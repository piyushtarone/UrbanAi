import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { ThemeSettingsComponent } from '../../shared/components/theme-settings/theme-settings.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent, ThemeSettingsComponent],
  template: `
    <div class="flex h-screen bg-background overflow-hidden font-sans">
      <app-sidebar></app-sidebar>
      <div class="flex flex-col flex-1 overflow-hidden relative">
        <app-navbar></app-navbar>
        <main class="flex-1 overflow-y-auto p-6 scroll-smooth z-0">
          <router-outlet></router-outlet>
        </main>
      </div>
      <app-theme-settings></app-theme-settings>
    </div>
  `
})
export class MainLayoutComponent {}
