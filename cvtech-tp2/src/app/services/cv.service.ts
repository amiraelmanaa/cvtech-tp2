import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, map, of, tap } from 'rxjs';
import { API_URL } from '../config/api';
import { FAKE_CVS } from '../data/fake-cvs';
import { Cv } from '../models/cv';
import { ToastService } from './toast.service';

/**
 * CvService : source unique de vérité pour les CVs (singleton).
 *
 * STATE = SIGNALS. Les composants lisent directement ces signaux :
 *   cvs()      la liste affichée
 *   loading()  vrai pendant le chargement
 *   offline()  vrai si l'API est tombée et qu'on affiche les FakeCvs
 * => aucune variable ne "voyage" d'un composant à l'autre.
 */
@Injectable({ providedIn: 'root' })
export class CvService {
  private readonly http = inject(HttpClient);
  private readonly toast = inject(ToastService);
  private readonly url = `${API_URL}/cvs`;

  private readonly _cvs = signal<Cv[]>([]);
  private readonly _loading = signal(false);
  private readonly _offline = signal(false);

  readonly cvs = this._cvs.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly offline = this._offline.asReadonly();

  /** GET /cvs — en cas d'erreur : FakeCvs + toast d'erreur (exercice 4). */
  loadCvs(): void {
    this._loading.set(true);
    this.http
      .get<Cv[]>(this.url)
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: (cvs) => {
          this._cvs.set(cvs);
          this._offline.set(false);
        },
        error: () => {
          this._cvs.set(FAKE_CVS);
          this._offline.set(true);
          this.toast.show("Problème de connexion à l'API : affichage des CVs de secours.", 'danger');
        },
      });
  }

  /**
   * GET /cvs/:id — en cas d'erreur : on cherche dans les FakeCvs + toast.
   * Retourne null si le CV n'existe nulle part.
   */
  getCvById(id: number): Observable<Cv | null> {
    return this.http.get<Cv>(`${this.url}/${id}`).pipe(
      catchError(() => {
        this._offline.set(true);
        this.toast.show("Problème de connexion à l'API : détail issu des CVs de secours.", 'danger');
        return of(FAKE_CVS.find((cv) => cv.id === id) ?? null);
      }),
    );
  }

  /**
   * DELETE /cvs/:id — nécessite d'être connecté : le token est ajouté
   * automatiquement par l'intercepteur (voir auth.interceptor.ts).
   * Retourne true si la suppression a réussi.
   */
  deleteCv(id: number): Observable<boolean> {
    // Mode hors ligne : les FakeCvs n'existent pas côté serveur -> suppression locale.
    if (this._offline()) {
      this._cvs.update((list) => list.filter((cv) => cv.id !== id));
      return of(true);
    }
    return this.http.delete(`${this.url}/${id}`).pipe(
      tap(() => this._cvs.update((list) => list.filter((cv) => cv.id !== id))),
      map(() => true),
      catchError((err) => {
        const message =
          err.status === 401
            ? 'Suppression refusée : veuillez vous (re)connecter.'
            : 'Erreur lors de la suppression du CV.';
        this.toast.show(message, 'danger');
        return of(false);
      }),
    );
  }
}
