import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SuggestionService } from '../suggestion.service';
import { Suggestion } from '../models';

@Component({
  selector: 'app-track',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="card">
        <h1>Track Your Suggestions</h1>
        <p class="muted">Enter your Employee ID to view all suggestions you submitted (non-anonymous).</p>
        <div class="grid-2">
          <div class="field">
            <label>Employee ID</label>
            <input [(ngModel)]="employeeId" placeholder="e.g. EMP1024" (keyup.enter)="search()">
          </div>
          <div class="field" style="display:flex;align-items:flex-end">
            <button class="btn" (click)="search()" [disabled]="!employeeId || loading">
              {{ loading ? 'Searching…' : 'Search' }}
            </button>
          </div>
        </div>
      </div>

      <div *ngIf="searched && !loading" style="margin-top:20px">
        <div *ngIf="results.length === 0" class="card muted">No suggestions found for this Employee ID.</div>

        <div class="card" *ngFor="let s of results" style="margin-bottom:14px">
          <div class="row">
            <div>
              <h3 style="margin-bottom:4px">{{ s.title }}</h3>
              <div class="muted">#{{ s.id }} · {{ s.category }} · {{ s.submissionDate | date:'medium' }}</div>
            </div>
            <span class="badge" [ngClass]="statusClass(s.status)">{{ s.status }}</span>
          </div>
          <p style="margin:12px 0">{{ s.details }}</p>

          <div class="timeline">
            <div *ngFor="let step of steps" class="step"
                 [class.done]="isReached(s.status, step)"
                 [class.current]="s.status === step">
              <span class="dot"></span>{{ step }}
            </div>
          </div>

          <div *ngIf="s.reviewer" class="muted" style="margin-top:10px"><strong>Reviewer:</strong> {{ s.reviewer }}</div>
          <div *ngIf="s.remarks" class="remarks"><strong>Remarks:</strong> {{ s.remarks }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .row { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; }
    .timeline { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
    .step { display:flex; align-items:center; gap:6px; font-size:13px; color:var(--muted);
            padding:4px 10px; border-radius:999px; background:#f1f3f5; }
    .step .dot { width:9px; height:9px; border-radius:50%; background:#cbd5e1; }
    .step.done { color:var(--success); background:#e8f5e9; }
    .step.done .dot { background:var(--success); }
    .step.current { font-weight:700; }
    .remarks { margin-top:8px; padding:10px 12px; background:#fff8e1; border-radius:8px; }
  `]
})
export class TrackComponent {
  employeeId = '';
  results: Suggestion[] = [];
  loading = false;
  searched = false;
  steps = ['New', 'Under Review', 'Approved', 'Implemented'];

  constructor(private svc: SuggestionService) {}

  search(): void {
    if (!this.employeeId) return;
    this.loading = true;
    this.searched = true;
    this.svc.list({ employeeId: this.employeeId }).subscribe({
      next: (r) => { this.results = r; this.loading = false; },
      error: () => { this.results = []; this.loading = false; }
    });
  }

  statusClass(status: string): string {
    return 'status-' + status.replace(/\s+/g, '');
  }

  isReached(current: string, step: string): boolean {
    if (current === 'Rejected') return step === 'New' || step === 'Under Review';
    return this.steps.indexOf(step) <= this.steps.indexOf(current);
  }
}
