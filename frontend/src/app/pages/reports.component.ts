import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SuggestionService } from '../suggestion.service';
import { MonthlyReport } from '../models';

@Component({
  selector: 'app-reports',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="row-head">
        <h1>📅 Monthly Reports</h1>
        <a routerLink="/admin" class="btn secondary small">← Dashboard</a>
      </div>

      <div class="card filters">
        <div style="display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap">
          <div class="field" style="margin:0">
            <label>Select Month</label>
            <input type="month" [(ngModel)]="month">
          </div>
          <button class="btn" (click)="load()">View Report</button>
        </div>
      </div>

      <div *ngIf="error" class="alert error">{{ error }}</div>

      <div *ngIf="report">
        <div class="grid-4" style="margin-top:16px">
          <div class="card stat">
            <div class="num">{{ report.total }}</div>
            <div class="muted">Suggestions this month</div>
          </div>
          <div class="card stat">
            <div class="num">{{ report.implemented.length }}</div>
            <div class="muted">Implemented</div>
          </div>
          <div class="card stat">
            <div class="num">{{ report.byBranch.length }}</div>
            <div class="muted">Active Branches</div>
          </div>
          <div class="card stat">
            <div class="num success">₹{{ report.totalRewards | number }}</div>
            <div class="muted">Total Rewards</div>
          </div>
        </div>

        <!-- Best employee idea -->
        <div class="card best" style="margin-top:20px" *ngIf="report.bestEmployeeIdea as best">
          <h3>🏆 Best Employee Idea</h3>
          <div class="best-body">
            <div>
              <div class="best-title">{{ best.title }}</div>
              <p class="muted" style="margin:4px 0">{{ best.category }} · {{ best.branchName || '—' }} · {{ best.department || '—' }}</p>
              <p style="margin:6px 0">
                By <strong>{{ best.isAnonymous ? 'Anonymous' : (best.employeeName || '—') }}</strong>
                <span class="muted" *ngIf="!best.isAnonymous && best.employeeId">({{ best.employeeId }})</span>
              </p>
            </div>
            <div class="best-score">
              <div class="num">{{ best.totalScore }}<span class="muted" style="font-size:14px">/100</span></div>
              <span class="reward-pill">₹{{ (best.rewardAmount || 0) | number }}</span>
            </div>
          </div>
        </div>
        <div class="card" style="margin-top:20px" *ngIf="!report.bestEmployeeIdea">
          <h3>🏆 Best Employee Idea</h3>
          <p class="muted">No scored suggestions this month yet.</p>
        </div>

        <div class="grid-2" style="margin-top:20px">
          <!-- Branch-wise -->
          <div class="card">
            <h3>Branch-wise Suggestions</h3>
            <div class="bar-row" *ngFor="let b of report.byBranch">
              <span class="bar-label">{{ b.branch }}</span>
              <div class="bar-track"><div class="bar-fill" [style.width.%]="pct(b.c)"></div></div>
              <span class="bar-val">{{ b.c }}</span>
            </div>
            <p *ngIf="report.byBranch.length === 0" class="muted">No data for this month.</p>
          </div>

          <!-- Department-wise -->
          <div class="card">
            <h3>Department-wise Suggestions</h3>
            <div class="bar-row" *ngFor="let d of report.byDepartment">
              <span class="bar-label">{{ d.department }}</span>
              <div class="bar-track"><div class="bar-fill cat" [style.width.%]="pct(d.c)"></div></div>
              <span class="bar-val">{{ d.c }}</span>
            </div>
            <p *ngIf="report.byDepartment.length === 0" class="muted">No data for this month.</p>
          </div>
        </div>

        <!-- Implemented suggestions -->
        <div class="card" style="margin-top:20px;overflow-x:auto">
          <h3>✅ Implemented Suggestions</h3>
          <table>
            <thead>
              <tr><th>ID</th><th>Title</th><th>Branch / Dept</th><th>Employee</th><th>Score</th><th>Reward</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let s of report.implemented">
                <td>#{{ s.id }}</td>
                <td><strong>{{ s.title }}</strong></td>
                <td>{{ s.branchName || '—' }}<br><span class="muted">{{ s.department || '—' }}</span></td>
                <td>{{ s.isAnonymous ? 'Anonymous' : (s.employeeName || '—') }}</td>
                <td>{{ s.totalScore != null ? s.totalScore + '/100' : '—' }}</td>
                <td><span class="reward-pill" [class.zero]="!s.rewardAmount">₹{{ (s.rewardAmount || 0) | number }}</span></td>
              </tr>
              <tr *ngIf="report.implemented.length === 0">
                <td colspan="6" class="muted" style="text-align:center;padding:20px">No implemented suggestions this month.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .row-head { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; }
    .stat { text-align:center; }
    .stat .num { font-size:28px; font-weight:800; color:var(--primary); }
    .stat .num.success { color:var(--success); }
    .bar-row { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
    .bar-label { width:140px; font-size:13px; }
    .bar-track { flex:1; height:14px; background:#eef1f4; border-radius:999px; overflow:hidden; }
    .bar-fill { height:100%; background:var(--primary); border-radius:999px; min-width:2px; }
    .bar-fill.cat { background:var(--accent); }
    .bar-val { width:30px; text-align:right; font-weight:700; font-size:13px; }
    .best { border:2px solid var(--accent); }
    .best-body { display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; }
    .best-title { font-size:18px; font-weight:700; }
    .best-score { text-align:center; }
    .best-score .num { font-size:30px; font-weight:800; color:var(--primary); }
    .reward-pill { display:inline-block; padding:2px 10px; border-radius:999px; background:#e6f4ea; color:#1e7e34; font-weight:700; font-size:13px; }
    .reward-pill.zero { background:#eef1f4; color:var(--muted); }
  `]
})
export class ReportsComponent implements OnInit {
  month = new Date().toISOString().slice(0, 7);
  report?: MonthlyReport;
  error = '';

  constructor(private svc: SuggestionService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.error = '';
    this.svc.getMonthlyReport(this.month).subscribe({
      next: (r) => this.report = r,
      error: () => this.error = 'Could not load report. Is the backend running on port 3000?'
    });
  }

  pct(n: number): number {
    if (!this.report || !this.report.total) return 0;
    return Math.round((n / this.report.total) * 100);
  }
}
