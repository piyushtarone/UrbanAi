import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-[#050507] flex items-center justify-center p-6">
      <div class="w-full max-w-md">
        <!-- Logo/Header -->
        <div class="text-center mb-10">
          <div class="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-primary/20 shadow-[0_0_50px_rgba(37,99,235,0.1)]">
            <svg class="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>
          <h1 class="text-4xl font-black text-white tracking-tighter mb-2">Admin <span class="text-primary italic">Portal</span></h1>
          <p class="text-slate-500 font-medium">UrbanAI Infrastructure Management</p>
        </div>

        <!-- Login Card -->
        <div class="bg-white/[0.02] backdrop-blur-3xl rounded-[40px] p-8 md:p-10 border border-white/5 shadow-2xl relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          
          <form (submit)="onLogin()" class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Administrator Email</label>
              <input type="email" [(ngModel)]="email" name="email" required
                     class="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all font-medium"
                     placeholder="admin@urbanai.com">
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Secure Password</label>
              <input type="password" [(ngModel)]="password" name="password" required
                     class="w-full bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary/50 transition-all font-medium"
                     placeholder="••••••••">
            </div>

            <div *ngIf="error" class="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-2xl text-sm font-bold animate-shake">
              {{ error }}
            </div>

            <button type="submit" [disabled]="loading"
                    class="w-full py-5 bg-primary text-white rounded-2xl font-black text-lg hover:bg-blue-600 transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-4 group">
              <span *ngIf="loading" class="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></span>
              {{ loading ? 'Authenticating...' : 'Access Command Center' }}
              <svg *ngIf="!loading" class="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </button>
          </form>
        </div>

        <!-- Footer -->
        <p class="text-center mt-10 text-slate-600 text-xs font-bold uppercase tracking-widest">
          Authorized Personnel Only
        </p>
      </div>
    </div>
  `,
  styles: [`
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
  `]
})
export class AdminLoginComponent {
  private http = inject(HttpClient);
  private router = inject(Router);
  private authService = inject(AuthService);

  email = '';
  password = '';
  loading = false;
  error = '';

  onLogin() {
    this.loading = true;
    this.error = '';

    this.http.post<any>('http://localhost:5000/api/auth/admin-login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        // We manually update the auth service state
        // Note: fetchProfile is private in my previous thought but public in AuthService.
        // Actually, fetchProfile is public.
        this.authService.fetchProfile().subscribe(() => {
          this.router.navigate(['/admin/users']);
        });
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Authentication failed';
      }
    });
  }
}
