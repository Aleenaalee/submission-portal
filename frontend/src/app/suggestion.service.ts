import { Injectable, isDevMode } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Suggestion, Meta, Stats, SuggestionFilter, ScorePatch, MonthlyReport } from './models';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class SuggestionService {
  private base = isDevMode() ? 'http://localhost:3000/api' : '/api';
  readonly fileBase = isDevMode() ? 'http://localhost:3000' : '';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private toParams(filter: SuggestionFilter = {}): HttpParams {
    let params = new HttpParams();
    Object.entries(filter).forEach(([k, v]) => {
      if (v) params = params.set(k, v);
    });
    return params;
  }

  getMeta(): Observable<Meta> {
    return this.http.get<Meta>(`${this.base}/meta`);
  }

  getStats(): Observable<Stats> {
    return this.http.get<Stats>(`${this.base}/stats`);
  }

  list(filter: SuggestionFilter = {}): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(`${this.base}/suggestions`, { params: this.toParams(filter) });
  }

  get(id: number): Observable<Suggestion> {
    return this.http.get<Suggestion>(`${this.base}/suggestions/${id}`);
  }

  create(form: FormData): Observable<Suggestion> {
    return this.http.post<Suggestion>(`${this.base}/suggestions`, form);
  }

  update(id: number, patch: { status?: string; reviewer?: string; remarks?: string } & ScorePatch): Observable<Suggestion> {
    return this.http.patch<Suggestion>(`${this.base}/suggestions/${id}`, patch);
  }

  getMonthlyReport(month?: string): Observable<MonthlyReport> {
    let params = new HttpParams();
    if (month) params = params.set('month', month);
    return this.http.get<MonthlyReport>(`${this.base}/reports/monthly`, { params });
  }

  exportUrl(filter: SuggestionFilter = {}): string {
    let params = this.toParams(filter);
    const token = this.auth.token;
    if (token) params = params.set('token', token);
    const qs = params.toString();
    return `${this.base}/export${qs ? '?' + qs : ''}`;
  }
}
