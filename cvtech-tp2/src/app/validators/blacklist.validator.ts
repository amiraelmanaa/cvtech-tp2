import { SchemaPath, validate } from '@angular/forms/signals';

/**
 * Exercice 8 : validateur personnalisé « email blacklisté » (Signal Forms).
 *
 * validate() reçoit le chemin du champ et une fonction qui retourne :
 *   - undefined          => champ valide ;
 *   - { kind, message }  => erreur (kind = identifiant de l'erreur).
 * On l'écrit comme une fonction réutilisable : on peut l'appliquer à n'importe
 * quel champ texte d'un formulaire.
 */
export function notBlacklisted(path: SchemaPath<string>, blacklist: readonly string[]): void {
  validate(path, ({ value }) => {
    const email = value().trim().toLowerCase();
    return blacklist.includes(email)
      ? { kind: 'blacklisted', message: 'Cet email est interdit (blacklisté).' }
      : undefined;
  });
}
