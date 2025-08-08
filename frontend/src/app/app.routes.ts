import { Routes } from '@angular/router';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { ApplyComponent } from './pages/apply/apply.component';
import { StudentDashboardComponent } from './pages/student-dashboard/student-dashboard.component';
import { AdminPortalComponent } from './pages/admin-portal/admin-portal.component';

export const routes: Routes = [
  { path: '', component: LandingPageComponent },
  { path: 'apply', component: ApplyComponent },
  { path: 'student-dashboard', component: StudentDashboardComponent },
  { path: 'admin-portal', component: AdminPortalComponent },
  { path: '**', redirectTo: '' },
];
