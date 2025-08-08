import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  private apiUrl = 'http://localhost:3000/api/applications';

  constructor(private http: HttpClient) {}

  // Submit application
  submitApplication(applicationData: any): Observable<any> {
    return this.http.post(this.apiUrl, applicationData);
  }

  // Get all applications (for admin)
  getAllApplications(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
