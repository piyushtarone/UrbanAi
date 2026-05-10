import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { take } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="h-[80px] bg-[#050507]/90 backdrop-blur-xl flex items-center justify-between px-6 md:px-12 z-50 sticky top-0 border-b border-white/5 text-white transition-all duration-300">
      
      <!-- Left side: Logo -->
      <div class="flex items-center gap-10">
        <a routerLink="/" class="flex items-center gap-3 group">
          <div class="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 group-hover:scale-105 transition-all duration-500 rotate-3 group-hover:rotate-0">
            <span class="text-2xl font-black italic text-white">U</span>
          </div>
          <span class="text-2xl font-bold tracking-tighter hidden md:block">URBAN<span class="text-primary italic">AI</span></span>
        </a>
      </div>
      
      <!-- Right side: Actions -->
      <div class="flex items-center gap-6">
        
        <ng-container *ngIf="authService.user$ | async as user; else guestActions">
          <!-- User Profile Brief -->
          <div class="flex items-center gap-5 pl-6 border-l border-white/10">
            <div class="hidden md:flex flex-col items-end leading-tight">
              <p class="text-sm font-bold text-white">{{ user.name }}</p>
              <p class="text-[10px] font-black uppercase tracking-widest" 
                 [ngClass]="user.role === 'admin' ? 'text-rose-400' : 'text-emerald-400'">
                {{ user.role === 'admin' ? 'Administrator' : 'Active Citizen' }}
              </p>
            </div>
            
            <div class="relative group">
              <img [src]="user.picture || 'https://ui-avatars.com/api/?name=' + user.name + '&background=' + (user.role === 'admin' ? 'F43F5E' : '10B981') + '&color=fff'" 
                   class="w-11 h-11 rounded-2xl border-2 border-white/10 group-hover:border-primary transition-all duration-300 cursor-pointer object-cover shadow-lg" 
                   [alt]="user.name">
              
              <!-- Dropdown -->
              <div class="absolute right-0 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <div class="w-64 bg-[#0d0d12] border border-white/10 rounded-[1.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden backdrop-blur-2xl">
                  <!-- Citizen Info -->
                  <div *ngIf="user.role !== 'admin'" class="p-5 border-b border-white/5 bg-white/[0.02]">
                    <p class="text-xs text-textMuted uppercase font-bold tracking-widest mb-1">Impact Score</p>
                    <p class="text-2xl font-black text-emerald-400">{{ user.impactScore }} <span class="text-[10px] text-textMuted font-normal">XP</span></p>
                  </div>
                  <!-- Admin Info -->
                  <div *ngIf="user.role === 'admin'" class="p-5 border-b border-white/5 bg-rose-500/5">
                    <p class="text-xs text-rose-400 uppercase font-bold tracking-widest mb-1">System Status</p>
                    <p class="text-lg font-black text-white">Full Authority Access</p>
                  </div>

                  <div class="p-2">
                    <button (click)="goToDashboard()" class="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-sm rounded-xl font-medium">
                      <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                      {{ user.role === 'admin' ? 'Command Center' : 'My Dashboard' }}
                    </button>
                    <button (click)="logout()" class="w-full flex items-center gap-3 px-4 py-3 hover:bg-rose-500/10 text-rose-400 transition-colors text-sm rounded-xl font-medium">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ng-container>

        <ng-template #guestActions>
          <div class="flex items-center gap-4">
            <a routerLink="/login" class="text-sm font-bold text-white/70 hover:text-white transition-colors mr-2">Login</a>
            <a routerLink="/login" class="px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-black hover:bg-blue-600 transition-all shadow-xl shadow-primary/30 uppercase tracking-tighter">
              Start Impact
            </a>
          </div>
        </ng-template>

      </div>
    </header>
  `,
  styles: [`
    :host { display: block; width: 100%; }
    .text-primary { color: #3b82f6; }
    .bg-primary { background-color: #3b82f6; }
  `]
})
export class NavbarComponent {
  authService = inject(AuthService);
  router = inject(Router);

  logout() {
    this.authService.logout();
  }

  goToDashboard() {
    const user = this.authService.isAuthenticated() ? (this.authService as any).userSubject.value : null;
    // Note: I can't access private userSubject. I should use observable or public getter.
    this.authService.user$.pipe(take(1)).subscribe(user => {
      if (user?.role === 'admin') {
        this.router.navigate(['/admin/users']);
      } else {
        this.router.navigate(['/profile']);
      }
    });
  }
}
