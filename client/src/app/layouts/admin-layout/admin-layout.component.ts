import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent],
  template: `
    <div class="flex h-screen bg-background overflow-hidden">
      <!-- Different sidebar could go here if needed, keeping main one for now -->
      <app-sidebar></app-sidebar>
      <div class="flex flex-col flex-1 overflow-hidden border-l-4 border-accent">
        <app-navbar></app-navbar>
        <div class="bg-accent/10 px-6 py-2 text-sm text-accent font-medium border-b border-border flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          Admin & Authority Mode Active
        </div>
        <main class="flex-1 overflow-y-auto p-6 scroll-smooth">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `
})
export class AdminLayoutComponent {}
