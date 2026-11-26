import { Injectable, inject, signal } from '@angular/core';
import { Cv } from '../models/cv';
import { ToastService } from './toast.service';

/**
 * EmbaucheService : liste des personnes embauchées (état partagé, en signal).
 * Le composant qui embauche (détail) et celui qui affiche (liste) lisent
 * le même signal : pas besoin de se passer la liste.
 */
@Injectable({ providedIn: 'root' })
export class EmbaucheService {
  private readonly toast = inject(ToastService);
  readonly BUDGET_MAX = 3;

  private readonly _embauches = signal<Cv[]>([]);
  readonly embauches = this._embauches.asReadonly();

  isEmbauche(cv: Cv): boolean {
    return this._embauches().some((e) => e.id === cv.id);
  }

  embaucher(cv: Cv): void {
    if (this.isEmbauche(cv)) {
      this.toast.show(`${cv.firstname} ${cv.name} est déjà embauché(e).`, 'info');
      return;
    }
    this._embauches.update((list) => [...list, cv]);
    if (this._embauches().length > this.BUDGET_MAX) {
      this.toast.show('⚠ Attention : le budget est dépassé !', 'warning');
    } else {
      this.toast.show(`${cv.firstname} ${cv.name} a été embauché(e).`, 'success');
    }
  }
}
