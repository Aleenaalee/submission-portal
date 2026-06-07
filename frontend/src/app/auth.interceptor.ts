import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

/** Attaches the admin Bearer token and handles expired/invalid sessions. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.token;
  if (token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req).pipe(
    catchError((err) => {
      // Don't bounce on a failed login attempt itself.
      if (err?.status === 401 && !req.url.endsWith('/login')) {
        auth.logout();
        router.navigate(['/admin/login']);
      }
      return throwError(() => err);
    })
  );
};
