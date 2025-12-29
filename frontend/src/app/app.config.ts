import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

import { routes } from './app.routes';

// Intercepteur pour ajouter le token JWT
const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('auth_token');
  
  if (token && !req.url.includes('/api/auth/')) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedReq);
  }
  
  return next(req);
};

// Intercepteur pour le débogage
const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('🚀 Requête HTTP:', req.method, req.url);
  if (req.body) {
    console.log('📦 Body:', req.body);
  }
  
  return next(req).pipe(
    tap({
      next: (response) => {
        console.log('✅ Réponse reçue:', response);
      },
      error: (error) => {
        console.error('❌ Erreur HTTP interceptée:', error);
      }
    })
  );
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor]))
  ]
};
