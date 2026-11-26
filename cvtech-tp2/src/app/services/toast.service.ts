import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'warning' | 'danger' | 'info';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

/**
 * ToastService : petites notifications (toasts) sans librairie externe.
 * L'état (la liste des toasts) est un SIGNAL : <app-toast> le lit et se met
 * à jour tout seul quand il change.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly(); // lecture seule pour l'extérieur
  private nextId = 0;

  /** Affiche un toast puis le supprime après "duration" ms. */
  show(message: string, type: ToastType = 'info', duration = 4000): void {
    const id = this.nextId++;
    this._toasts.update((list) => [...list, { id, message, type }]);
    setTimeout(() => this.remove(id), duration);
  }

  remove(id: number): void {
    this._toasts.update((list) => list.filter((t) => t.id !== id));
  }
}
