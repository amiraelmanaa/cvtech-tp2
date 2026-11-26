import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FieldTree, FormField, email, form, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { LoginCredentials } from '../../models/auth';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { notBlacklisted } from '../../validators/blacklist.validator';

/** Emails refusés par le validateur personnalisé (exercice 8). */
const BLACKLIST = ['admin@admin.com', 'test@test.com', 'spam@spam.com'];

/**
 * Formulaire de connexion avec les SIGNAL FORMS (Angular 22).
 *
 * 1) Le MODÈLE est un signal : credentials.
 * 2) form(modèle, règles) crée le formulaire et ses règles de validation.
 * 3) Dans le template, [formField]="loginForm.email" lie l'<input> au champ.
 * Chaque champ expose des signaux : value(), touched(), dirty(), invalid(), errors().
 */
@Component({
  selector: 'app-login',
  imports: [FormField],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly credentials = signal<LoginCredentials>({ email: '', password: '' });

  protected readonly loginForm = form(this.credentials, (path) => {
    // Email : obligatoire + format valide + pas blacklisté
    required(path.email, { message: "L'email est obligatoire." });
    email(path.email, { message: "Format d'email invalide." });
    notBlacklisted(path.email, BLACKLIST);
    // Password : obligatoire + au moins 4 caractères
    required(path.password, { message: 'Le mot de passe est obligatoire.' });
    minLength(path.password, 4, { message: 'Au moins 4 caractères.' });
  });

  protected readonly loading = signal(false);

  /**
   * Erreur visible seulement si le champ est invalide ET que l'utilisateur
   * l'a touché (blur) ou modifié : un champ vide jamais touché n'est pas rouge.
   */
  protected showError(field: FieldTree<string>): boolean {
    const state = field();
    return state.invalid() && (state.touched() || state.dirty());
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    if (this.loginForm().invalid()) return;

    this.loading.set(true);
    this.auth.login(this.credentials()).subscribe({
      next: () => {
        this.loading.set(false);
        this.toast.show('Connexion réussie.', 'success');
        this.router.navigate(['/cv']);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show('Email ou mot de passe incorrect.', 'danger');
      },
    });
  }
}
