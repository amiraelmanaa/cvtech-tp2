import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from '../config/api';
import { AuthService } from '../services/auth.service';

/**
 * Exercice 14 : intercepteur qui ajoute le token à CHAQUE requête vers l'API
 * si l'utilisateur est connecté. On n'écrit plus de header dans les services.
 *
 * - HttpRequest est immuable => on la clone avec le nouveau header.
 * - On ne l'ajoute que pour notre API (jamais pour un autre site).
 * - LoopBack accepte le token brut dans le header "Authorization".
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();

  if (!token || !req.url.startsWith(API_URL)) {
    return next(req);
  }
  return next(req.clone({ headers: req.headers.set('Authorization', token) }));
};
