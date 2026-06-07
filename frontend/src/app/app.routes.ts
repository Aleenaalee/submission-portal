import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { SubmitComponent } from './pages/submit.component';
import { TrackComponent } from './pages/track.component';
import { AdminDashboardComponent } from './pages/admin-dashboard.component';
import { AdminListComponent } from './pages/admin-list.component';
import { ReportsComponent } from './pages/reports.component';
import { LoginComponent } from './pages/login.component';
import { adminGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'submit', component: SubmitComponent },
  { path: 'track', component: TrackComponent },
  { path: 'admin/login', component: LoginComponent },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: 'admin/suggestions', component: AdminListComponent, canActivate: [adminGuard] },
  { path: 'admin/reports', component: ReportsComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
