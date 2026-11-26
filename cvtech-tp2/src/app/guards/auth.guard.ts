import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

/** Route réservée aux utilisateurs CONNECTÉS (sinon redirection vers /login). */
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  if (auth.isLoggedIn()) return true;

  inject(ToastService).show('Veuillez vous connecter pour accéder à cette page.', 'warning');
  return inject(Router).createUrlTree(['/login']);
};

/** Route réservée aux VISITEURS : un utilisateur déjà connecté ne voit pas /login. */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isLoggedIn() ? inject(Router).createUrlTree(['/cv']) : true;
};
