import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { CvService } from '../../services/cv.service';
import { EmbaucheService } from '../../services/embauche.service';
import { ToastService } from '../../services/toast.service';
import { cvImage } from '../../utils/cv-image';

/**
 * Page détail d'un CV (route /cv/:id).
 *
 * - id = input.required() : grâce à withComponentInputBinding, le paramètre
 *   ":id" de l'URL est injecté ici automatiquement (plus besoin d'ActivatedRoute).
 * - rxResource : charge les données quand id() change et expose des signaux
 *   (value(), isLoading()). C'est la façon moderne de faire un GET avec les signals.
 */
@Component({
  selector: 'app-cv-detail',
  imports: [RouterLink],
  templateUrl: './cv-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CvDetailComponent {
  private readonly cvService = inject(CvService);
  private readonly embaucheService = inject(EmbaucheService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly id = input.required<string>(); // vient de l'URL

  protected readonly cvResource = rxResource({
    params: () => Number(this.id()),
    stream: ({ params }) => this.cvService.getCvById(params),
  });

  protected readonly cv = computed(() => this.cvResource.value() ?? null);
  protected readonly image = computed(() => cvImage(this.cv()?.path));
  protected readonly deleting = signal(false);

  protected embaucher(): void {
    const cv = this.cv();
    if (cv) this.embaucheService.embaucher(cv);
  }

  /** Supprime le CV puis retourne à la liste (exercice 3 et 12). */
  protected supprimer(): void {
    const cv = this.cv();
    if (!cv) return;

    this.deleting.set(true);
    this.cvService.deleteCv(cv.id).subscribe((ok) => {
      this.deleting.set(false);
      if (ok) {
        this.toast.show(`Le CV de ${cv.firstname} ${cv.name} a été supprimé.`, 'success');
        this.router.navigate(['/cv']);
      }
    });
  }
}
