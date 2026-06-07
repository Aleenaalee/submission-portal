import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SuggestionService } from '../suggestion.service';

@Component({
  selector: 'app-submit',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="card">
        <h1>Submit a Suggestion</h1>
        <p class="muted">Have an idea to improve our processes? We'd love to hear it.</p>

        <div *ngIf="successId" class="alert success">
          ✅ Suggestion submitted successfully! Your reference ID is
          <strong>#{{ successId }}</strong>.
          <a routerLink="/track">Track its status</a>.
        </div>
        <div *ngIf="error" class="alert error">{{ error }}</div>

        <form (ngSubmit)="submit()" #f="ngForm">
          <div class="field">
            <label>
              <input type="checkbox" style="width:auto;margin-right:8px"
                     [(ngModel)]="model.isAnonymous" name="isAnonymous">
              Submit anonymously (your name & ID will not be stored)
            </label>
          </div>

          <div class="grid-2" *ngIf="!model.isAnonymous">
            <div class="field">
              <label>Employee ID</label>
              <input [(ngModel)]="model.employeeId" name="employeeId" placeholder="e.g. EMP1024">
            </div>
            <div class="field">
              <label>Employee Name</label>
              <input [(ngModel)]="model.employeeName" name="employeeName" placeholder="Full name">
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <label>Branch Name</label>
              <input [(ngModel)]="model.branchName" name="branchName" placeholder="e.g. Kochi Main">
            </div>
            <div class="field">
              <label>Department</label>
              <select [(ngModel)]="model.department" name="department">
                <option value="">-- Select --</option>
                <option *ngFor="let d of departments" [value]="d">{{ d }}</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label>Suggestion Category *</label>
            <select [(ngModel)]="model.category" name="category" required>
              <option value="">-- Select Category --</option>
              <option *ngFor="let c of categories" [value]="c">{{ c }}</option>
            </select>
          </div>

          <div class="field">
            <label>Suggestion Title *</label>
            <input [(ngModel)]="model.title" name="title" required maxlength="150"
                   placeholder="Short summary of your idea">
          </div>

          <div class="field">
            <label>Detailed Suggestion *</label>
            <textarea [(ngModel)]="model.details" name="details" required
                      placeholder="Describe your idea, the problem it solves, and expected benefits"></textarea>
          </div>

          <div class="field">
            <label>Attachment (optional, max 10MB)</label>
            <input type="file" (change)="onFile($event)" name="attachment">
          </div>

          <button class="btn" type="submit" [disabled]="!f.valid || saving">
            {{ saving ? 'Submitting…' : 'Submit Suggestion' }}
          </button>
        </form>
      </div>
    </div>
  `
})
export class SubmitComponent implements OnInit {
  categories: string[] = [];
  departments = ['Operations', 'Gold Loan', 'Collections', 'IT', 'HR', 'Marketing', 'Accounts', 'Management', 'Customer Service', 'Compliance'];
  file: File | null = null;
  saving = false;
  error = '';
  successId: number | null = null;

  model: any = {
    employeeId: '', employeeName: '', branchName: '', department: '',
    category: '', title: '', details: '', isAnonymous: false
  };

  constructor(private svc: SuggestionService) {}

  ngOnInit(): void {
    this.svc.getMeta().subscribe(m => this.categories = m.categories);
  }

  onFile(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.file = input.files?.[0] ?? null;
  }

  submit(): void {
    this.error = '';
    this.successId = null;
    this.saving = true;

    const fd = new FormData();
    Object.entries(this.model).forEach(([k, v]) => fd.append(k, v as string));
    if (this.file) fd.append('attachment', this.file);

    this.svc.create(fd).subscribe({
      next: (s) => {
        this.saving = false;
        this.successId = s.id;
        this.model = { employeeId: '', employeeName: '', branchName: '', department: '', category: '', title: '', details: '', isAnonymous: false };
        this.file = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      error: (err) => {
        this.saving = false;
        this.error = err?.error?.error || 'Failed to submit. Please ensure the backend is running.';
      }
    });
  }
}
