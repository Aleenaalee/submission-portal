import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SuggestionService } from '../suggestion.service';
import { Suggestion, SuggestionFilter, ScoreCriterion } from '../models';

@Component({
  selector: 'app-admin-list',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="row-head">
        <h1>All Suggestions</h1>
        <div style="display:flex;gap:8px">
          <a routerLink="/admin" class="btn secondary small">← Dashboard</a>
          <a [href]="exportLink()" class="btn success small">⬇ Export to Excel</a>
        </div>
      </div>

      <div class="card filters">
        <div class="grid-4">
          <div>
            <label>Branch</label>
            <input [(ngModel)]="filter.branch" placeholder="Any branch">
          </div>
          <div>
            <label>Department</label>
            <select [(ngModel)]="filter.department">
              <option value="">Any</option>
              <option *ngFor="let d of departments" [value]="d">{{ d }}</option>
            </select>
          </div>
          <div>
            <label>Category</label>
            <select [(ngModel)]="filter.category">
              <option value="">Any</option>
              <option *ngFor="let c of categories" [value]="c">{{ c }}</option>
            </select>
          </div>
          <div>
            <label>Status</label>
            <select [(ngModel)]="filter.status">
              <option value="">Any</option>
              <option *ngFor="let s of statuses" [value]="s">{{ s }}</option>
            </select>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
          <input [(ngModel)]="filter.search" placeholder="Search title or details…" style="max-width:320px">
          <button class="btn" (click)="load()">Apply Filters</button>
          <button class="btn secondary" (click)="reset()">Reset</button>
        </div>
      </div>

      <div *ngIf="error" class="alert error">{{ error }}</div>

      <div class="card" style="margin-top:16px;overflow-x:auto">
        <p class="muted">{{ items.length }} result(s)</p>
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Title</th><th>Category</th><th>Branch / Dept</th>
              <th>Employee</th><th>Status</th><th>Score / Reward</th><th>Submitted</th><th></th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let s of items">
              <td>#{{ s.id }}</td>
              <td><strong>{{ s.title }}</strong></td>
              <td>{{ s.category }}</td>
              <td>{{ s.branchName || '—' }}<br><span class="muted">{{ s.department || '—' }}</span></td>
              <td>
                <ng-container *ngIf="s.isAnonymous">🕶 Anonymous</ng-container>
                <ng-container *ngIf="!s.isAnonymous">{{ s.employeeName || '—' }}<br><span class="muted">{{ s.employeeId }}</span></ng-container>
              </td>
              <td><span class="badge" [ngClass]="'status-' + s.status.replace(' ','')">{{ s.status }}</span></td>
              <td>
                <ng-container *ngIf="s.totalScore != null; else noScore">
                  <strong>{{ s.totalScore }}</strong><span class="muted">/100</span><br>
                  <span class="reward-pill" [class.zero]="!s.rewardAmount">₹{{ (s.rewardAmount || 0) | number }}</span>
                </ng-container>
                <ng-template #noScore><span class="muted">Not scored</span></ng-template>
              </td>
              <td class="muted">{{ s.submissionDate | date:'short' }}</td>
              <td><button class="btn small secondary" (click)="open(s)">Manage</button></td>
            </tr>
            <tr *ngIf="items.length === 0 && !loading">
              <td colspan="9" class="muted" style="text-align:center;padding:24px">No suggestions match these filters.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Manage drawer/modal -->
    <div class="overlay" *ngIf="selected" (click)="close()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="row-head">
          <h2 style="margin:0">#{{ selected.id }} · {{ selected.title }}</h2>
          <button class="btn secondary small" (click)="close()">✕</button>
        </div>
        <span class="badge" [ngClass]="'status-' + selected.status.replace(' ','')">{{ selected.status }}</span>

        <div class="meta-grid">
          <div><span class="muted">Category</span><br>{{ selected.category }}</div>
          <div><span class="muted">Branch</span><br>{{ selected.branchName || '—' }}</div>
          <div><span class="muted">Department</span><br>{{ selected.department || '—' }}</div>
          <div><span class="muted">Employee</span><br>
            {{ selected.isAnonymous ? 'Anonymous' : (selected.employeeName || '—') }}
            <span class="muted" *ngIf="!selected.isAnonymous && selected.employeeId">({{ selected.employeeId }})</span>
          </div>
        </div>

        <h4>Detailed Suggestion</h4>
        <p style="white-space:pre-wrap">{{ selected.details }}</p>

        <p *ngIf="selected.attachment">
          📎 <a [href]="svc.fileBase + selected.attachment" target="_blank">View attachment</a>
        </p>

        <hr>
        <div class="grid-2">
          <div class="field">
            <label>Change Status</label>
            <select [(ngModel)]="edit.status">
              <option *ngFor="let s of statuses" [value]="s">{{ s }}</option>
            </select>
          </div>
          <div class="field">
            <label>Assign Reviewer</label>
            <input [(ngModel)]="edit.reviewer" placeholder="Reviewer name">
          </div>
        </div>
        <div class="field">
          <label>Remarks</label>
          <textarea [(ngModel)]="edit.remarks" placeholder="Add review remarks / reward notes"></textarea>
        </div>

        <div class="scoring-section">
          <div class="scoring-header">
            <h4>💯 Idea Scoring &amp; Reward</h4>
            <p class="muted">Rate each criterion out of {{ maxPerCriterion }}. Total out of 100 dictates the reward.</p>
          </div>
          
          <div class="score-inputs-wrapper">
            <div class="score-input-card" *ngFor="let c of scoreCriteria">
              <div class="score-input-header">
                <label>{{ c.label }}</label>
                <span class="muted">{{ scores[c.key] || 0 }} / {{ maxPerCriterion }}</span>
              </div>
              <div class="score-input-control">
                <input type="range" class="score-slider" min="0" [max]="maxPerCriterion" [(ngModel)]="scores[c.key]" (ngModelChange)="clampScores()">
                <input type="number" class="score-number" min="0" [max]="maxPerCriterion" [(ngModel)]="scores[c.key]" (ngModelChange)="clampScores()">
              </div>
            </div>
          </div>

          <div class="score-results-card">
            <div class="result-box">
              <span class="result-label">Total Score</span>
              <div class="result-value">
                <span class="big-num" [class.high]="liveTotal() >= 90" [class.mid]="liveTotal() >= 60 && liveTotal() < 90">{{ liveTotal() }}</span>
                <span class="muted-small">/ 100</span>
              </div>
            </div>
            <div class="result-divider"></div>
            <div class="result-box">
              <span class="result-label">Calculated Reward</span>
              <div class="result-value reward-val" [class.has-reward]="liveReward() > 0">
                ₹{{ liveReward() | number }}
              </div>
            </div>
          </div>
          
          <div class="reward-legend-bar">
            <div class="legend-item" [class.active]="liveTotal() >= 90">
              <div class="dot gold"></div> 90–100 &rarr; ₹1,000
            </div>
            <div class="legend-item" [class.active]="liveTotal() >= 75 && liveTotal() < 90">
              <div class="dot silver"></div> 75–89 &rarr; ₹500
            </div>
            <div class="legend-item" [class.active]="liveTotal() >= 60 && liveTotal() < 75">
              <div class="dot bronze"></div> 60–74 &rarr; ₹250
            </div>
          </div>
        </div>

        <div *ngIf="saveMsg" class="alert success">{{ saveMsg }}</div>
        <button class="btn" (click)="save()" [disabled]="saving">{{ saving ? 'Saving…' : 'Save Changes' }}</button>
      </div>
    </div>
  `,
  styles: [`
    .row-head { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
    .filters { margin-top:8px; }
    .overlay { position:fixed; inset:0; background:rgba(0,0,0,0.45); display:flex; justify-content:flex-end; z-index:999; }
    .modal { width:560px; max-width:100%; height:100%; background:#fff; padding:24px; overflow-y:auto; box-shadow:-4px 0 16px rgba(0,0,0,0.2); }
    .meta-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin:16px 0; font-size:14px; }
    hr { border:none; border-top:1px solid var(--border); margin:18px 0; }
    .scoring-section { background: #fafbfc; border: 1px solid var(--border); border-radius: 16px; padding: 24px; margin: 24px 0; }
    .scoring-header h4 { margin: 0 0 6px; font-size: 18px; color: #111; letter-spacing: -0.3px; }
    .score-inputs-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
    .score-input-card { background: #fff; border: 1px solid #eaeaea; padding: 16px; border-radius: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.02); }
    .score-input-header { display: flex; justify-content: space-between; margin-bottom: 12px; align-items: center; }
    .score-input-header label { margin: 0; font-size: 13px; font-weight: 700; color: #333; }
    .score-input-control { display: flex; gap: 12px; align-items: center; }
    .score-slider { flex: 1; accent-color: var(--primary); cursor: ew-resize; }
    .score-number { width: 66px; padding: 8px; text-align: center; border-radius: 8px; border: 1.5px solid #eaeaea; font-weight: 700; background: #fafafa; }
    .score-number:focus { border-color: var(--primary); background: #fff; outline: none; }
    .score-results-card { display: flex; background: linear-gradient(135deg, #1e293b, #0f172a); border-radius: 16px; padding: 20px 24px; color: #fff; align-items: center; justify-content: space-around; box-shadow: 0 10px 24px rgba(0,0,0,0.12); }
    .result-box { text-align: center; flex: 1; }
    .result-label { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; margin-bottom: 6px; font-weight: 600; }
    .result-value { display: flex; align-items: baseline; justify-content: center; gap: 4px; }
    .big-num { font-size: 42px; font-weight: 800; line-height: 1; }
    .big-num.high { color: #4ade80; }
    .big-num.mid { color: #fbbf24; }
    .muted-small { color: #64748b; font-size: 18px; font-weight: 600; }
    .result-divider { width: 1px; height: 50px; background: rgba(255,255,255,0.15); }
    .reward-val { font-size: 38px; font-weight: 800; color: #475569; transition: all 0.3s; line-height: 1; }
    .reward-val.has-reward { color: #fbbf24; text-shadow: 0 0 20px rgba(251,191,36,0.3); }
    .reward-legend-bar { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; margin-top: 24px; padding-top: 16px; border-top: 1px solid #eaeaea; }
    .legend-item { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #94a3b8; transition: all 0.2s; font-weight: 500; }
    .legend-item.active { color: #1e293b; font-weight: 800; transform: scale(1.05); }
    .dot { width: 12px; height: 12px; border-radius: 50%; opacity: 0.4; }
    .legend-item.active .dot { opacity: 1; box-shadow: 0 0 12px currentColor; }
    .dot.gold { background: #fbbf24; color: #fbbf24; }
    .dot.silver { background: #94a3b8; color: #94a3b8; }
    .dot.bronze { background: #ea580c; color: #ea580c; }
    @media(max-width: 600px) {
      .score-inputs-wrapper { grid-template-columns: 1fr; }
      .score-results-card { flex-direction: column; gap: 20px; }
      .result-divider { width: 100%; height: 1px; }
      .reward-legend-bar { flex-direction: column; align-items: center; gap: 12px; }
    }
    .reward-pill { display:inline-block; padding:2px 8px; border-radius:999px; background:#e6f4ea; color:#1e7e34; font-weight:700; font-size:12px; }
    .reward-pill.zero { background:#eef1f4; color:var(--muted); }
  `]
})
export class AdminListComponent implements OnInit {
  items: Suggestion[] = [];
  categories: string[] = [];
  statuses: string[] = [];
  departments = ['Operations', 'Gold Loan', 'Collections', 'IT', 'HR', 'Marketing', 'Accounts', 'Management', 'Customer Service', 'Compliance'];
  filter: SuggestionFilter = {};
  loading = false;
  error = '';

  selected: Suggestion | null = null;
  edit: { status: string; reviewer: string; remarks: string } = { status: '', reviewer: '', remarks: '' };
  saving = false;
  saveMsg = '';

  scoreCriteria: ScoreCriterion[] = [
    { key: 'scoreCostSaving', label: 'Cost Saving' },
    { key: 'scoreProcessImprovement', label: 'Process Improvement' },
    { key: 'scoreCustomerExperience', label: 'Customer Experience' },
    { key: 'scoreComplianceImprovement', label: 'Compliance Improvement' }
  ];
  maxPerCriterion = 25;
  scores: Record<string, number | null> = {};

  constructor(public svc: SuggestionService) {}

  ngOnInit(): void {
    this.svc.getMeta().subscribe(m => {
      this.categories = m.categories;
      this.statuses = m.statuses;
      if (m.scoreCriteria?.length) this.scoreCriteria = m.scoreCriteria;
      if (m.maxPerCriterion) this.maxPerCriterion = m.maxPerCriterion;
    });
    this.load();
  }

  clampScores(): void {
    for (const c of this.scoreCriteria) {
      let v = this.scores[c.key];
      if (v == null || (v as any) === '') { this.scores[c.key] = null; continue; }
      v = Math.max(0, Math.min(this.maxPerCriterion, Math.round(Number(v))));
      this.scores[c.key] = v;
    }
  }

  liveTotal(): number {
    return this.scoreCriteria.reduce((sum, c) => sum + (Number(this.scores[c.key]) || 0), 0);
  }

  liveReward(): number {
    const t = this.liveTotal();
    if (t >= 90) return 1000;
    if (t >= 75) return 500;
    if (t >= 60) return 250;
    return 0;
  }

  private hasAnyScore(): boolean {
    return this.scoreCriteria.some(c => this.scores[c.key] != null);
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.svc.list(this.filter).subscribe({
      next: (r) => { this.items = r; this.loading = false; },
      error: () => { this.error = 'Could not load suggestions. Is the backend running?'; this.loading = false; }
    });
  }

  reset(): void {
    this.filter = {};
    this.load();
  }

  exportLink(): string {
    return this.svc.exportUrl(this.filter);
  }

  open(s: Suggestion): void {
    this.selected = s;
    this.saveMsg = '';
    this.edit = { status: s.status, reviewer: s.reviewer || '', remarks: s.remarks || '' };
    this.scores = {
      scoreCostSaving: s.scoreCostSaving ?? null,
      scoreProcessImprovement: s.scoreProcessImprovement ?? null,
      scoreCustomerExperience: s.scoreCustomerExperience ?? null,
      scoreComplianceImprovement: s.scoreComplianceImprovement ?? null
    };
  }

  close(): void {
    this.selected = null;
  }

  save(): void {
    if (!this.selected) return;
    this.saving = true;
    const patch: any = { ...this.edit };
    if (this.hasAnyScore()) {
      for (const c of this.scoreCriteria) {
        patch[c.key] = Number(this.scores[c.key]) || 0;
      }
    }
    this.svc.update(this.selected.id, patch).subscribe({
      next: (updated) => {
        this.saving = false;
        this.saveMsg = 'Saved successfully.';
        const i = this.items.findIndex(x => x.id === updated.id);
        if (i >= 0) this.items[i] = updated;
        this.selected = updated;
      },
      error: () => { this.saving = false; this.saveMsg = 'Save failed.'; }
    });
  }
}
