import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './apply.component.html',
  styleUrl: './apply.component.scss',
})
export class ApplyComponent {
  currentStep = 1;

  // Application data structure
  applicationData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    university: '',
    major: '',
    selectedSkills: {
      programming: [] as string[],
      tools: [] as string[],
      languages: [] as string[],
    },
    departmentPreferences: {} as { [key: string]: string },
    motivation: '',
  };

  // Skills options
  programmingSkills = [
    'JavaScript',
    'Python',
    'Java',
    'C++',
    'PHP',
    'C#',
    'HTML/CSS',
    'SQL',
  ];

  toolsSkills = [
    'Git',
    'Docker',
    'MongoDB',
    'MySQL',
    'Photoshop',
    'Figma',
    'Excel',
    'PowerPoint',
  ];

  languages = ['Arabic', 'French', 'English', 'Spanish'];

  // Ministry departments
  departments = [
    {
      id: 'cyber-security',
      name: 'Cyber Security & Information Protection',
      description:
        'Network security, data protection, and cybersecurity protocols',
    },
    {
      id: 'youth-development',
      name: 'Youth Development Programs',
      description:
        'Community outreach, leadership training, and youth empowerment',
    },
    {
      id: 'sports-development',
      name: 'Sports Development & Promotion',
      description:
        'Sports programs, facilities management, and athletic development',
    },
    {
      id: 'digital-services',
      name: 'Digital Services & Innovation',
      description:
        'E-government initiatives, digital transformation, and tech solutions',
    },
    {
      id: 'human-resources',
      name: 'Human Resources & Civil Service',
      description:
        'Personnel management, training, and administrative services',
    },
    {
      id: 'communications',
      name: 'Communications & Public Relations',
      description:
        'Media relations, public outreach, and communications strategy',
    },
  ];

  constructor(
    private router: Router,
    private applicationService: ApplicationService
  ) {}

  // Navigation methods
  nextStep() {
    if (this.currentStep < 4) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  // Skills management
  toggleSkill(
    category: 'programming' | 'tools' | 'languages',
    skill: string,
    event: any
  ) {
    const isChecked = event.target.checked;
    const skillArray = this.applicationData.selectedSkills[category];

    if (isChecked) {
      if (!skillArray.includes(skill)) {
        skillArray.push(skill);
      }
    } else {
      const index = skillArray.indexOf(skill);
      if (index > -1) {
        skillArray.splice(index, 1);
      }
    }
  }

  // Get ordered department preferences for review
  getOrderedPreferences() {
    const preferences = [];
    for (const [deptId, rank] of Object.entries(
      this.applicationData.departmentPreferences
    )) {
      if (rank) {
        const department = this.departments.find((d) => d.id === deptId);
        preferences.push({
          rank: rank === '1' ? '1st' : rank === '2' ? '2nd' : '3rd',
          department: department?.name || 'Unknown',
        });
      }
    }
    return preferences.sort((a, b) => a.rank.localeCompare(b.rank));
  }

  // Submit application - UPDATED TO SAVE TO DATABASE
  submitApplication() {
    console.log('Submitting application:', this.applicationData);

    // Show loading state
    const submitButton = document.querySelector(
      '.btn-success'
    ) as HTMLButtonElement;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';
    }

    // Send to backend
    this.applicationService.submitApplication(this.applicationData).subscribe({
      next: (response) => {
        console.log('✅ Application saved to database:', response);
        alert(
          `Application submitted successfully! Your application ID is: ${response.applicationId}`
        );
        this.router.navigate(['/student-dashboard']);
      },
      error: (error) => {
        console.error('❌ Error submitting application:', error);
        alert('Error submitting application. Please try again.');

        // Re-enable button
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = 'Submit Application';
        }
      },
    });
  }
}
