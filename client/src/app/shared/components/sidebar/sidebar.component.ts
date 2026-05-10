import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="w-[280px] h-full bg-sidebarBg border-r border-border flex flex-col transition-all z-20 shadow-[2px_0_10px_rgba(0,0,0,0.05)]">
      <!-- Logo Header -->
      <div class="h-[60px] px-6 flex items-center justify-between border-b border-border">
        <div>
          <h1 class="text-[24px] font-bold tracking-tight text-textMain">Urban<span class="text-primary">AI</span></h1>
          <p class="text-[10px] text-textMuted font-semibold uppercase tracking-wider">Smart City Platform</p>
        </div>
        <button class="text-primary hover:bg-primary/5 p-1 rounded transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto py-4 custom-scrollbar">
        <!-- Section: Main Navigation -->
        <div class="mb-4">
          <p class="px-6 text-[11px] font-bold text-primary uppercase tracking-wider mb-2">MAIN NAVIGATION</p>
          
          <a routerLink="/dashboard" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" [routerLinkActiveOptions]="{exact: true}" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Dashboard
          </a>
          <a routerLink="/citizen-report" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
            Report Issue
          </a>
          <a routerLink="/map" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
            Map View
          </a>
          <a routerLink="/issues" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" [routerLinkActiveOptions]="{exact: true}" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
            Issues List
          </a>
        </div>

        <!-- Section: Management -->
        <div class="mb-4 mt-6">
          <p class="px-6 text-[11px] font-bold text-primary uppercase tracking-wider mb-2">MANAGEMENT</p>
          <a routerLink="/admin/analytics" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            Admin Dashboard
          </a>
          <a routerLink="/admin/users" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            Users
          </a>
          <a routerLink="/authority" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            Authority Panel
          </a>
          <a routerLink="/payments" routerLinkActive="bg-blue-50/80 text-primary border-r-4 border-primary" class="flex items-center px-6 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            Payments
          </a>
        </div>
      </nav>
    </aside>
  `
})
export class SidebarComponent {}
