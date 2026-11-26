import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../config/api';
import { LoginCredentials, LoginResponse } from '../models/auth';

const TOKEN_KEY = 'cvtech_token';

/**
 * AuthService : gère la connexion de l'utilisateur.
 * L'état (le token) est un signal :
 *   - isLoggedIn est un signal DÉRIVÉ (computed) : jamais désynchronisé du token ;
 *   - un effect() recopie automatiquement le token dans le localStorage.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _token = signal<string | null>(this.readStoredToken());
  readonly token = this._token.asReadonly();
  readonly isLoggedIn = computed(() => this._token() !== null);

  constructor() {
    // À chaque changement du token (login / logout) on met le localStorage à jour.
    effect(() => {
      const token = this._token();
      try {
        if (token) localStorage.setItem(TOKEN_KEY, token);
        else localStorage.removeItem(TOKEN_KEY);
      } catch {
        /* localStorage indisponible (navigation privée...) : on ignore */
      }
    });
  }

  /** POST /Users/login — en cas de succès on garde le token (res.id). */
  login(credentials: LoginCredentials): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${API_URL}/Users/login`, credentials)
      .pipe(tap((res) => this._token.set(res.id)));
  }

  logout(): void {
    this._token.set(null);
    this.router.navigate(['/login']);
  }

  private readStoredToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  }
}
