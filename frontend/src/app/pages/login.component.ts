import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <!-- Decorative background blooms -->
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      
      <div class="login-glass-card">
        <div class="auth-icon">
          <!-- SVG Lock Icon -->
          <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" class="auth-lock">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>
        
        <h1>Admin Portal</h1>
        <p>Please enter your admin credentials to review and manage employee suggestions.</p>

        <div *ngIf="error" class="alert error glass-alert">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          {{ error }}
        </div>

        <form (ngSubmit)="submit()">
          <div class="input-group">
            <label>Master Password</label>
            <input type="password" [(ngModel)]="password" name="password"
                   placeholder="••••••••" autocomplete="current-password" autofocus>
          </div>
          
          <button class="submit-btn" type="submit" [disabled]="loading || !password">
            <span *ngIf="!loading">Authenticate Securely</span>
            <span *ngIf="loading" class="spinner-text">
              <svg class="spinner" viewBox="0 0 50 50">
                <circle class="path" cx="25" cy="25" r="20" fill="none" stroke-width="5"></circle>
              </svg>
              Verifying...
            </span>
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      min-height: calc(100vh - 160px);
      display: flex;
      align-items: center;
      justify-content: center;
      background: #fafbfa; /* subtle off-white */
      position: relative;
      overflow: hidden;
      padding: 40px 20px;
    }
    
    /* Animated Orbs */
    .blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(70px);
      z-index: 0;
      opacity: 0.5;
    }
    .blob-1 { 
      width: 450px; height: 450px; 
      background: #ffebee; 
      top: -100px; left: -100px; 
      animation: float 12s infinite alternate ease-in-out; 
    }
    .blob-2 { 
      width: 350px; height: 350px; 
      background: #ffcdd2; 
      bottom: -80px; right: -80px; 
      opacity: 0.4; 
      animation: float 9s infinite alternate-reverse ease-in-out; 
    }
    
    @keyframes float {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(30px, 40px) scale(1.1); }
    }

    /* Glassmorphism Card */
    .login-glass-card {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 420px;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(255,255,255,0.8);
      border-radius: 28px;
      padding: 48px 40px;
      box-shadow: 0 20px 40px rgba(183,28,28,0.06), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(255,255,255,0.4);
      text-align: center;
      opacity: 0;
      animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes slideUpFade {
      to { transform: translateY(0); opacity: 1; }
      from { transform: translateY(20px); opacity: 0; }
    }

    .auth-icon {
      width: 72px;
      height: 72px;
      background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
      border-radius: 22px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 24px;
      box-shadow: 0 10px 24px rgba(183,28,28,0.25);
      color: #fff;
      transform: rotate(-8deg);
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .login-glass-card:hover .auth-icon {
      transform: rotate(0deg) scale(1.08);
    }

    h1 {
      font-size: 28px;
      font-weight: 800;
      margin-bottom: 12px;
      color: #1a1a2e;
      letter-spacing: -0.5px;
    }
    p {
      color: #6b7280;
      font-size: 15px;
      margin-bottom: 36px;
      line-height: 1.6;
    }

    .input-group {
      text-align: left;
      margin-bottom: 28px;
    }
    .input-group label {
      font-size: 13px;
      font-weight: 700;
      color: #4b5563;
      margin-bottom: 8px;
      display: block;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .input-group input {
      width: 100%;
      padding: 16px 20px;
      background: #f3f4f6;
      border: 2px solid transparent;
      border-radius: 14px;
      font-size: 16px;
      color: #111;
      font-weight: 500;
      transition: all 0.3s;
      letter-spacing: 2px; /* standard for passwords */
    }
    .input-group input:focus {
      background: #fff;
      border-color: var(--primary-light);
      box-shadow: 0 0 0 4px rgba(183,28,28,0.1);
      outline: none;
    }
    .input-group input::placeholder {
      letter-spacing: normal;
      color: #a1a1aa;
    }

    .submit-btn {
      width: 100%;
      padding: 16px;
      border: none;
      border-radius: 14px;
      background: linear-gradient(135deg, var(--primary-mid), var(--primary-dark));
      color: #fff;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(183,28,28,0.3);
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(183,28,28,0.4);
      background: linear-gradient(135deg, var(--primary), #5c0000);
    }
    .submit-btn:disabled {
      background: #e5e7eb;
      color: #9ca3af;
      box-shadow: none;
      cursor: not-allowed;
    }

    .glass-alert {
      background: rgba(255,235,238,0.8);
      border-left: none;
      border-radius: 12px;
      color: var(--primary-dark);
      margin-bottom: 24px;
      backdrop-filter: blur(4px);
      align-items: center;
    }

    .spinner-text {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .spinner {
      animation: rotate 2s linear infinite;
      width: 20px;
      height: 20px;
    }
    .path {
      stroke: #fff;
      stroke-linecap: round;
      animation: dash 1.5s ease-in-out infinite;
    }
    
    @keyframes rotate { 100% { transform: rotate(360deg); } }
    @keyframes dash {
      0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; }
      50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; }
      100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; }
    }
    
    @media(max-width: 500px) {
      .login-glass-card { padding: 40px 24px; }
      .blob-1 { width: 300px; height: 300px; }
      .blob-2 { width: 250px; height: 250px; }
    }
  `]
})
export class LoginComponent {
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router, private route: ActivatedRoute) {}

  submit(): void {
    if (!this.password) return;
    this.loading = true;
    this.error = '';
    this.auth.login(this.password).subscribe({
      next: () => {
        this.loading = false;
        const redirect = this.route.snapshot.queryParamMap.get('redirect') || '/admin';
        this.router.navigateByUrl(redirect);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.error || 'Authentication denied. Invalid master password.';
      }
    });
  }
}
