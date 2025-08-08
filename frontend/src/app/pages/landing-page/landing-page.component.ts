import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent {
  constructor(private router: Router) {}

  goToApplication() {
    this.router.navigate(['/apply']);
  }

  goToStudentDashboard() {
    this.router.navigate(['/student-dashboard']);
  }

  goToAdminPortal() {
    this.router.navigate(['/admin-portal']);
  }
}
