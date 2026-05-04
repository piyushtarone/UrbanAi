import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <header class="h-[60px] bg-[var(--header-bg)] flex items-center justify-between px-6 z-10 shadow-md text-white transition-all duration-300">
      
      <!-- Left side: Search -->
      <div class="flex items-center">
        <button class="p-2 rounded-full hover:bg-white/10 transition-colors mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <input type="text" placeholder="Search..." class="hidden md:block bg-white/10 border border-white/20 text-white text-sm rounded-full pl-4 pr-4 py-1.5 focus:outline-none focus:bg-white/20 transition-colors placeholder-white/60 w-64">
      </div>
      
      <!-- Right side: Notifications & Profile -->
      <div class="flex items-center space-x-2 md:space-x-4">
        
        <!-- Notifications -->
        <button class="relative w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          <!-- Notification badge -->
          <span class="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-[var(--header-bg)] rounded-full"></span>
        </button>
        
        <!-- User Profile -->
        <div class="flex items-center space-x-3 pl-2 border-l border-white/20 cursor-pointer hover:opacity-80 transition-opacity">
          <div class="hidden md:block text-right leading-tight">
            <p class="text-sm font-semibold">City Admin</p>
            <p class="text-[10px] opacity-70">Authority Level</p>
          </div>
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[var(--color-primary)] font-bold text-sm">
            CA
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
        </div>

      </div>
    </header>
  `
})
export class NavbarComponent {}
