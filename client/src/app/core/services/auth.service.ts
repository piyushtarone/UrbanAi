import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap, catchError, of, finalize } from 'rxjs';
import { SocialAuthService, GoogleLoginProvider, SocialUser } from '@abacritt/angularx-social-login';
import { Router } from '@angular/router';

export interface User {
  _id: string;
  googleId?: string;
  email: string;
  name: string;
  picture?: string;
  role: 'citizen' | 'admin';
  reportsCount: number;
  impactScore: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private socialAuthService = inject(SocialAuthService);
  private router = inject(Router);
  
  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();
  
  private initializedSubject = new BehaviorSubject<boolean>(false);
  initialized$ = this.initializedSubject.asObservable();
  
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor() {
    this.socialAuthService.authState.subscribe((socialUser) => {
      if (socialUser && socialUser.idToken) {
        if (!this.userSubject.value) {
          this.loginWithGoogle(socialUser.idToken).subscribe();
        }
      }
    });

    const token = localStorage.getItem('token');
    if (token) {
      this.fetchProfile().pipe(
        finalize(() => this.initializedSubject.next(true))
      ).subscribe();
    } else {
      this.initializedSubject.next(true);
    }
  }

  loginWithGoogle(token: string) {
    return this.http.post<{ user: User, token: string }>(`${this.apiUrl}/google`, { token }).pipe(
      tap(({ user, token }) => {
        localStorage.setItem('token', token);
        this.userSubject.next(user);
        if (this.router.url === '/login') {
          this.router.navigate(['/']);
        }
      }),
      catchError(err => {
        console.error('Login failed:', err);
        return of(null);
      })
    );
  }

  fetchProfile() {
    return this.http.get<User>(`${this.apiUrl}/profile`).pipe(
      tap(user => {
        this.userSubject.next(user);
      }),
      catchError(err => {
        console.error('Profile fetch failed:', err);
        if (err.status === 401 || err.status === 403) {
          this.logout();
        }
        return of(null);
      })
    );
  }

  logout() {
    this.socialAuthService.signOut().catch(() => {});
    localStorage.removeItem('token');
    this.userSubject.next(null);
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return !!this.userSubject.value;
  }

  isInitialized(): boolean {
    return this.initializedSubject.value;
  }
}
