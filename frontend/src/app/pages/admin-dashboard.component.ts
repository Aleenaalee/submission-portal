import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SuggestionService } from '../suggestion.service';
import { Stats } from '../models';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-container">
      <div class="row-head">
        <div>
          <h1 class="page-title">Executive Dashboard</h1>
          <p class="muted">Overview of the employee innovation pipeline</p>
        </div>
        <div class="head-actions">
          <a routerLink="/admin/reports" class="btn secondary">📅 Monthly Reports</a>
          <a routerLink="/admin/suggestions" class="btn">View All Suggestions →</a>
        </div>
      </div>

      <div *ngIf="stats" class="dashboard-content">
        <!-- Top row glassmorphic stat cards -->
        <div class="grid-4 stat-grid">
          <div class="glass-stat-card primary hover-card">
            <div class="stat-icon">📈</div>
            <div class="stat-info">
              <span class="muted-label">Total Suggestions</span>
              <div class="num">{{ stats.total }}</div>
            </div>
          </div>
          <div class="glass-stat-card new-card hover-card">
            <div class="stat-icon">✨</div>
            <div class="stat-info">
              <span class="muted-label">New</span>
              <div class="num">{{ stats.byStatus['New'] || 0 }}</div>
            </div>
          </div>
           <div class="glass-stat-card review-card hover-card">
            <div class="stat-icon">🔍</div>
            <div class="stat-info">
              <span class="muted-label">Under Review</span>
              <div class="num">{{ stats.byStatus['Under Review'] || 0 }}</div>
            </div>
          </div>
          <div class="glass-stat-card success-card hover-card">
            <div class="stat-icon">🏆</div>
            <div class="stat-info">
              <span class="muted-label">Approved</span>
              <div class="num">{{ stats.byStatus['Approved'] || 0 }}</div>
            </div>
          </div>
        </div>

        <div class="grid-2 chart-grid">
          <div class="premium-card">
            <div class="card-header">
              <h3>Pipeline by Status</h3>
              <span class="card-chip">Health</span>
            </div>
            <div class="card-body">
              <div class="animated-bar-row" *ngFor="let s of allStatuses; let i = index">
                <div class="bar-meta">
                  <span class="bar-label">{{ s }}</span>
                  <span class="bar-val" [ngClass]="'text-status-' + s.replace(' ','')">{{ stats.byStatus[s] || 0 }}</span>
                </div>
                <div class="bar-track">
                  <div class="bar-fill" [ngClass]="'bg-status-' + s.replace(' ','')"
                       [style.width.%]="pct(stats.byStatus[s] || 0)"
                       [style.animation-delay]="(i * 0.1) + 's'"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="premium-card">
            <div class="card-header">
              <h3>Top Categories</h3>
              <span class="card-chip highlight">Trends</span>
            </div>
            <div class="card-body scrollable-body">
              <div class="animated-bar-row" *ngFor="let c of stats.byCategory; let i = index">
                <div class="bar-meta">
                  <span class="bar-label">{{ c.category }}</span>
                  <span class="bar-val strong">{{ c.c }}</span>
                </div>
                <div class="bar-track thin">
                  <div class="bar-fill cat" [style.width.%]="pct(c.c)" [style.animation-delay]="(i * 0.1) + 's'"></div>
                </div>
              </div>
              <div *ngIf="stats.byCategory.length === 0" class="empty-state">
                <span class="empty-icon">📊</span>
                <p class="muted">No category data yet.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="premium-card mt-24">
           <div class="card-header">
             <h3>Department Participation</h3>
             <span class="card-chip">Analytics</span>
           </div>
           <div class="card-body">
             <div class="grid-auto dept-grid">
               <div class="dept-card hover-lift" *ngFor="let d of stats.byDepartment">
                 <div class="dept-icon">🏢</div>
                 <div class="dept-num">{{ d.c }}</div>
                 <div class="dept-name">{{ d.department }}</div>
               </div>
             </div>
             <div *ngIf="stats.byDepartment.length === 0" class="empty-state">
                <span class="empty-icon">🏢</span>
                <p class="muted">No department data yet.</p>
             </div>
           </div>
        </div>
      </div>

      <div *ngIf="error" class="alert error">{{ error }}</div>
    </div>
  `,
  styles: [`
    .dashboard-container { max-width: 1100px; margin: 0 auto; padding: 40px 20px; }
    .page-title { font-size: 32px; font-weight: 800; margin-bottom: 4px; color: #111; letter-spacing: -0.5px; }
    .row-head { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px; margin-bottom: 32px; border-bottom: 1px solid var(--border); padding-bottom: 24px; }
    .head-actions { display:flex; gap:12px; flex-wrap:wrap; }
    
    .dashboard-content { animation: fadeIn 0.5s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    /* Glass Stat Cards */
    .stat-grid { margin-bottom: 32px; gap: 20px; }
    .glass-stat-card {
      background: #fff;
      border: 1px solid #eaeaea;
      border-radius: 20px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.03);
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s;
      position: relative;
      overflow: hidden;
    }
    .hover-card:hover { transform: translateY(-4px) scale(1.02); box-shadow: 0 12px 24px rgba(0,0,0,0.08); }
    .glass-stat-card::before { content: ''; position: absolute; top:0; left:0; right:0; height:4px; opacity: 0.8; }
    .glass-stat-card.primary::before { background: linear-gradient(90deg, var(--primary), var(--primary-light)); }
    .glass-stat-card.new-card::before { background: linear-gradient(90deg, #fbbf24, #f59e0b); }
    .glass-stat-card.review-card::before { background: linear-gradient(90deg, #3b82f6, #60a5fa); }
    .glass-stat-card.success-card::before { background: linear-gradient(90deg, #10b981, #34d399); }
    
    .stat-icon {
      width: 52px; height: 52px;
      border-radius: 16px;
      display: flex; align-items: center; justify-content: center;
      font-size: 24px;
      background: #f8fafc;
      border: 1px solid #f1f5f9;
    }
    .glass-stat-card.primary .stat-icon { background: #fee2e2; border-color: #fecaca; }
    
    .stat-info { display: flex; flex-direction: column; }
    .muted-label { font-size: 13px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 2px; }
    .glass-stat-card .num { font-size: 32px; font-weight: 800; color: #0f172a; line-height: 1; }

    /* Premium Cards */
    .chart-grid { gap: 24px; }
    .mt-24 { margin-top: 24px; }
    .premium-card {
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.02);
    }
    .card-header {
      padding: 20px 24px;
      border-bottom: 1px solid #f1f5f9;
      display: flex; justify-content: space-between; align-items: center;
      background: #fafbfc;
    }
    .card-header h3 { margin: 0; font-size: 18px; color: #1e293b; font-weight: 800; letter-spacing:-0.3px; }
    .card-chip { font-size: 11px; font-weight: 700; padding: 4px 10px; background: #e2e8f0; color: #475569; border-radius: 999px; text-transform: uppercase; letter-spacing:0.5px;}
    .card-chip.highlight { background: #fee2e2; color: var(--primary-dark); }
    
    .card-body { padding: 24px; }
    .scrollable-body { max-height: 400px; overflow-y: auto; padding-right: 8px; }
    .scrollable-body::-webkit-scrollbar { width: 6px; }
    .scrollable-body::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 4px; }
    .scrollable-body::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }

    /* Animated Bars */
    .animated-bar-row { margin-bottom: 18px; }
    .animated-bar-row:last-child { margin-bottom: 0; }
    .bar-meta { display: flex; justify-content: space-between; margin-bottom: 6px; align-items: baseline; }
    .bar-label { font-size: 14px; font-weight: 600; color: #334155; }
    .bar-val { font-size: 15px; font-weight: 800; }
    .bar-val.strong { color: #0f172a; }
    
    .bar-track { height: 12px; background: #f1f5f9; border-radius: 999px; overflow: hidden; }
    .bar-track.thin { height: 8px; }
    
    .bar-fill { 
      height: 100%; border-radius: 999px; width: 0; 
      animation: fillBar 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    @keyframes fillBar { from { width: 0; } }

    /* Status Colors */
    .text-status-New { color: #d97706; }
    .bg-status-New { background: linear-gradient(90deg, #fbbf24, #f59e0b); }
    .text-status-UnderReview { color: #2563eb; }
    .bg-status-UnderReview { background: linear-gradient(90deg, #60a5fa, #3b82f6); }
    .text-status-Approved { color: #059669; }
    .bg-status-Approved { background: linear-gradient(90deg, #34d399, #10b981); }
    .text-status-Implemented { color: #4f46e5; }
    .bg-status-Implemented { background: linear-gradient(90deg, #818cf8, #4f46e5); }
    .text-status-Rejected { color: #dc2626; }
    .bg-status-Rejected { background: linear-gradient(90deg, #f87171, #ef4444); }
    
    .bar-fill.cat { background: linear-gradient(90deg, #94a3b8, #64748b); }

    /* Department Grid */
    .grid-auto { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
    .dept-card {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 24px 20px;
      text-align: center;
      transition: all 0.3s;
    }
    .hover-lift:hover { transform: translateY(-6px); box-shadow: 0 12px 24px rgba(0,0,0,0.06); border-color: #cbd5e1; background: #fff; }
    .dept-icon { font-size: 32px; margin-bottom: 12px; filter: grayscale(1); opacity: 0.6; transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
    .hover-lift:hover .dept-icon { filter: grayscale(0); opacity: 1; transform: scale(1.15) rotate(5deg); }
    .dept-num { font-size: 32px; font-weight: 800; color: #0f172a; margin-bottom: 4px; line-height: 1; }
    .dept-name { font-size: 13px; font-weight: 600; color: #64748b; line-height: 1.2; text-transform: uppercase; letter-spacing: 0.5px; }

    .empty-state { text-align: center; padding: 40px 20px; }
    .empty-icon { font-size: 40px; display: block; margin-bottom: 12px; opacity: 0.3; }

    @media(max-width: 800px) {
      .stat-grid { grid-template-columns: 1fr 1fr; }
      .chart-grid { grid-template-columns: 1fr; }
    }
    @media(max-width: 500px) {
      .stat-grid { grid-template-columns: 1fr; }
      .row-head { padding-bottom: 16px; margin-bottom: 24px; }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  stats?: Stats;
  error = '';
  allStatuses = ['New', 'Under Review', 'Approved', 'Rejected', 'Implemented'];
  mainStatuses = ['New', 'Under Review', 'Approved'];

  constructor(private svc: SuggestionService) {}

  ngOnInit(): void {
    this.svc.getStats().subscribe({
      next: (s) => this.stats = s,
      error: () => this.error = 'Could not load stats. Is the backend running on port 3000?'
    });
  }

  pct(n: number): number {
    if (!this.stats || !this.stats.total) return 0;
    return Math.round((n / this.stats.total) * 100);
  }
}
