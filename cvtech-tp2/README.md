# CvTech — TP2 Angular RT4 (Angular 22, Signals)

## 1. Lancer le projet sur votre machine

Prérequis : Node.js 20/22+ et Angular CLI (`npm install -g @angular/cli`).

1. Dézippez `cvtech-tp2.zip` et ouvrez le dossier `cvtech-tp2` dans VS Code.
2. Dans un terminal, dans ce dossier :
   ```
   npm install
   ng serve -o
   ```
3. Ouvrez http://localhost:4200

(Si vous préférez garder votre projet TP1 : remplacez seulement son dossier `src/app` par celui de ce projet.)

## 2. Tester l'API et le login

- Swagger : https://apilb.tridevs.net/explorer/
- Il faut un compte : dans le Swagger, `POST /Users` avec `{ "email": "...", "password": "..." }` (mot de passe ≥ 4 caractères).
- Ensuite dans l'app : **Login** → vous êtes redirigé vers `/cv`.

Scénario de test complet :
1. `/cv` : la liste vient de l'API. Si l'API est coupée (mode avion) : FakeCvs + toast rouge.
2. Cliquer **Détails** sans être connecté → redirigé vers `/login` (guard).
3. Se connecter → **Détails** → **Delete** → retour à la liste (le token est ajouté par l'intercepteur).
4. Une fois connecté, aller sur `/login` → redirigé vers `/cv` (guest guard).
5. Login : champs vides touchés → bordure rouge ; mot de passe < 4 caractères → erreur ; `test@test.com` → refusé (blacklist) ; bouton **Envoyer** désactivé tant que le formulaire est invalide.

## 3. Corrections demandées par le prof (TP1 → TP2)

| Demande du prof | Ce qu'on a fait |
|---|---|
| Signals pour tout le state | Services : `signal()` privé + `asReadonly()` public. Valeurs dérivées : `computed()` (ex : TTC, `isLoggedIn`). Chargement HTTP : `rxResource`. Formulaire : **Signal Forms**. Directive : signal + `host`. |
| Plus de variable qui fait des allers-retours entre composants | L'état partagé vit dans des **services** (`CvService`, `AuthService`, `EmbaucheService`, `ToastService`) : chaque composant lit le signal directement. Plus de `@Output` ni de `selectedCv` qui remonte puis redescend. |
| Parent → enfant | `input()` / `input.required()` (au lieu de `@Input`). Le paramètre d'URL `:id` arrive aussi dans un `input()` (`withComponentInputBinding`). |
| Templates dans des fichiers dédiés | Chaque composant a son `.html` (`templateUrl`) et son `.css` si besoin. Aucun `template:` inline. |
| Angular à jour | Standalone, `@if/@for`, `inject()`, guards/intercepteur fonctionnels, `OnPush`, lazy loading (`loadComponent`), pas de zone.js. |

## 4. Exercices ↔ fichiers

| Exo | Fichier(s) |
|---|---|
| 2 Header + liens | `components/header/`, `app.routes.ts` |
| 3 Page détail, bouton détails, delete | `components/cv-detail/`, `components/cv-card/` |
| 4 API + FakeCvs + toast d'erreur | `services/cv.service.ts`, `data/fake-cvs.ts`, `services/toast.service.ts` |
| 5-7 Formulaire login + erreurs | `components/login/` |
| 8 Validateur email blacklisté | `validators/blacklist.validator.ts` |
| 10-11 Headers / Params | gérés par l'intercepteur (`HttpHeaders` immuable → `clone`) |
| 12 Login + token localStorage + delete | `services/auth.service.ts`, `cv.service.ts` |
| 13 Guards | `guards/auth.guard.ts` (`authGuard`, `guestGuard`) |
| 14 Intercepteur token | `interceptors/auth.interceptor.ts`, `app.config.ts` |

## 5. Si ça ne marche pas

- **Delete répond 401** : le token n'est pas accepté dans le header. Dans `auth.interceptor.ts`, remplacez le `clone` par :
  `req.clone({ params: req.params.set('access_token', token) })`
- **Les images/ids ne s'affichent pas** : regardez la réponse réelle de `GET /cvs` (onglet Network) et adaptez `models/cv.ts` (par ex. `id` en `string`).
- **`ng` bloqué sur Windows PowerShell** : `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
