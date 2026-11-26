import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';

/**
 * Table de routage. loadComponent = chargement PARESSEUX (lazy) : le code d'un
 * composant n'est téléchargé que quand on visite sa route.
 */
export const routes: Routes = [
  {
    path: '',
    title: 'Accueil',
    loadComponent: () => import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'cv',
    title: 'Liste des CVs',
    loadComponent: () => import('./components/cv-page/cv-page.component').then((m) => m.CvPageComponent),
  },
  {
    // Page détail : :id est lu par le composant. Réservée aux connectés (guard).
    path: 'cv/:id',
    title: 'Détail du CV',
    canActivate: [authGuard],
    loadComponent: () => import('./components/cv-detail/cv-detail.component').then((m) => m.CvDetailComponent),
  },
  {
    // Un utilisateur déjà connecté ne peut pas voir /login (guestGuard).
    path: 'login',
    title: 'Connexion',
    canActivate: [guestGuard],
    loadComponent: () => import('./components/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'todo',
    title: 'Todo',
    loadComponent: () => import('./components/todo/todo.component').then((m) => m.TodoComponent),
  },
  {
    path: 'week-todo',
    title: 'Week Todo',
    loadComponent: () => import('./components/week-todo/week-todo.component').then((m) => m.WeekTodoComponent),
  },
  {
    path: 'mini-word',
    title: 'Mini Word',
    loadComponent: () => import('./components/mini-word/mini-word.component').then((m) => m.MiniWordComponent),
  },
  {
    path: 'color',
    title: 'Color',
    loadComponent: () => import('./components/color/color.component').then((m) => m.ColorComponent),
  },
  {
    path: 'ttc',
    title: 'TTC',
    loadComponent: () => import('./components/ttc/ttc.component').then((m) => m.TtcComponent),
  },
  {
    path: 'rainbow',
    title: 'Rainbow',
    loadComponent: () => import('./components/rainbow/rainbow.component').then((m) => m.RainbowComponent),
  },
  { path: '**', redirectTo: '' }, // URL inconnue => accueil
];
