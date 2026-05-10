import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { GoogleSigninButtonModule } from '@abacritt/angularx-social-login';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, GoogleSigninButtonModule],
  template: `
    <div class="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 relative overflow-hidden">
      <!-- Background Decorations -->
      <div class="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[150px] -mr-32 -mt-32"></div>
      <div class="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/5 rounded-full blur-[150px] -ml-32 -mb-32"></div>
      
      <div class="max-w-md w-full relative z-10">
        <!-- Logo -->
        <div class="flex flex-col items-center mb-12">
          <div class="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30 mb-4 animate-bounce-slow">
            <span class="text-3xl font-black italic text-white">U</span>
          </div>
          <h1 class="text-3xl font-bold tracking-tighter text-white">URBAN<span class="text-primary">AI</span></h1>
          <p class="text-textMuted mt-2 text-center">Join the revolution in urban management</p>
        </div>

        <!-- Login Card -->
        <div class="bg-white/5 border border-white/10 p-8 md:p-10 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl space-y-8">
          <div class="text-center space-y-2">
            <h2 class="text-2xl font-bold text-white">Welcome Back</h2>
            <p class="text-sm text-textMuted">Login to your account to start making an impact</p>
          </div>

          <div class="flex flex-col items-center gap-4 py-4">
            <asl-google-signin-button type="standard" size="large" text="continue_with" shape="pill" [width]="320"></asl-google-signin-button>
          </div>

          <div class="relative py-4">
            <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-white/10"></div></div>
            <div class="relative flex justify-center text-xs uppercase"><span class="bg-[#0a0a0f] px-4 text-textMuted tracking-widest">Secure Access</span></div>
          </div>

          <div class="space-y-4">
            <div class="flex items-start gap-3 p-4 rounded-2xl bg-primary/10 border border-primary/20">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <p class="text-[11px] text-white/70 leading-relaxed">
                By signing in, you help us verify the authenticity of urban reports, ensuring the safety and accuracy of our shared data.
              </p>
            </div>
          </div>
        </div>

        <div class="mt-8 text-center">
          <a routerLink="/" class="text-sm text-textMuted hover:text-white transition-colors flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7 7-7" /></svg>
            Back to Home
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .animate-bounce-slow {
      animation: bounce 3s infinite;
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
      50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
    }
  `]
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);

  constructor() {
    this.authService.user$.subscribe(user => {
      if (user) {
        this.router.navigate(['/']);
      }
    });
  }
}
