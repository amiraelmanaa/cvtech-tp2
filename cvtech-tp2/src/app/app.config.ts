import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding : les paramètres de l'URL (/cv/:id) arrivent
    // directement dans un input() du composant (voir CvDetailComponent).
    provideRouter(routes, withComponentInputBinding()),
    // HttpClient + notre intercepteur de token (exercice 14).
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
  ],
};
