import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Issue {
  _id: string;
  title: string;
  category: string;
  description: string;
  status: 'pending' | 'verified' | 'resolved' | 'rejected';
  createdAt: string;
  impactRating: number;
  images?: string[];
  location?: {
    address: string;
    lat: number;
    lng: number;
  };
  reporter?: {
    _id: string;
    name: string;
    email: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/issues';

  getMyReports(): Observable<Issue[]> {
    return this.http.get<Issue[]>(`${this.apiUrl}/my-reports`);
  }

  submitReport(formData: FormData): Observable<Issue> {
    return this.http.post<Issue>(this.apiUrl, formData);
  }

  getAllReports(): Observable<Issue[]> {
    return this.http.get<Issue[]>(this.apiUrl);
  }

  updateStatus(id: string, status: string): Observable<Issue> {
    return this.http.patch<Issue>(`${this.apiUrl}/${id}/status`, { status });
  }
}
