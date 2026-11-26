import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cv } from '../../models/cv';
import { DEFAULT_AVATAR, cvImage } from '../../utils/cv-image';

/**
 * Une ligne de la liste : image, nom, bouton « Détails ».
 * Le bouton utilise routerLink : il ouvre la page /cv/:id (exercice 3).
 */
@Component({
  selector: 'app-cv-card',
  imports: [RouterLink],
  templateUrl: './cv-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CvCardComponent {
  readonly cv = input.required<Cv>();

  // Signal d'état local : passe à true si l'image ne se charge pas.
  private readonly imageFailed = signal(false);

  // Signal dérivé : se recalcule tout seul si cv() ou imageFailed() change.
  protected readonly image = computed(() => (this.imageFailed() ? DEFAULT_AVATAR : cvImage(this.cv().path)));

  protected onImageError(): void {
    this.imageFailed.set(true);
  }
}
