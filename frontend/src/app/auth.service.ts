import { Injectable, signal, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const TOKEN_KEY = 'sp_admin_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = isDevMode() ? 'http://localhost:3000/api' : '/api';
  /** Reactive signal so templates can react to login state. */
  readonly isLoggedIn = signal<boolean>(!!localStorage.getItem(TOKEN_KEY));

  constructor(private http: HttpClient) {}

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  login(password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.base}/login`, { password }).pipe(
      tap(res => {
        localStorage.setItem(TOKEN_KEY, res.token);
        this.isLoggedIn.set(true);
      })
    );
  }

  logout(): void {
    const token = this.token;
    if (token) {
      // Best-effort server-side invalidation; ignore errors.
      this.http.post(`${this.base}/logout`, {}).subscribe({ error: () => {} });
    }
    localStorage.removeItem(TOKEN_KEY);
    this.isLoggedIn.set(false);
  }
}
