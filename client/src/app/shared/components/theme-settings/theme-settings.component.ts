import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, ThemeColor } from '../../../core/services/theme.service';

@Component({
  selector: 'app-theme-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex" [class.translate-x-full]="!isOpen" style="transition: transform 0.3s ease-in-out;">
      
      <!-- Toggle Button -->
      <button 
        (click)="isOpen = !isOpen"
        class="absolute -left-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white text-gray-700 shadow-[0_0_15px_rgba(0,0,0,0.1)] rounded-l-lg flex items-center justify-center hover:text-primary transition-colors border border-r-0 border-border"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 animate-[spin_3s_linear_infinite]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      <!-- Settings Panel -->
      <div class="w-72 bg-card border-l border-border shadow-2xl h-auto py-6 rounded-l-lg">
        <div class="px-6 pb-4 border-b border-border">
          <h3 class="text-lg font-bold text-textMain">Theme Settings</h3>
          <p class="text-xs text-textMuted mt-1">Customize your workspace</p>
        </div>

        <div class="p-6 space-y-6">
          <!-- Light / Dark Mode Toggle -->
          <div>
            <p class="text-xs font-bold text-textMuted uppercase tracking-wider mb-3">Display Mode</p>
            <div class="flex items-center space-x-3">
              <button 
                (click)="themeService.setMode('light')"
                class="flex-1 py-2 px-3 rounded border text-sm font-medium transition-colors flex items-center justify-center gap-2"
                [class.border-primary]="themeService.currentMode() === 'light'"
                [class.bg-primary]="themeService.currentMode() === 'light'"
                [class.text-white]="themeService.currentMode() === 'light'"
                [class.border-border]="themeService.currentMode() !== 'light'"
                [class.text-textMain]="themeService.currentMode() !== 'light'"
                [class.hover:bg-gray-50]="themeService.currentMode() !== 'light'"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                Light
              </button>
              
              <button 
                (click)="themeService.setMode('dark')"
                class="flex-1 py-2 px-3 rounded border text-sm font-medium transition-colors flex items-center justify-center gap-2"
                [class.border-primary]="themeService.currentMode() === 'dark'"
                [class.bg-primary]="themeService.currentMode() === 'dark'"
                [class.text-white]="themeService.currentMode() === 'dark'"
                [class.border-border]="themeService.currentMode() !== 'dark'"
                [class.text-textMain]="themeService.currentMode() !== 'dark'"
                [class.hover:bg-gray-800]="themeService.currentMode() !== 'dark'"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                Dark
              </button>
            </div>
          </div>

          <!-- Color Palette Options -->
          <div>
            <p class="text-xs font-bold text-textMuted uppercase tracking-wider mb-3">Color Palette</p>
            <div class="flex flex-wrap gap-3">
              <!-- Purple -->
              <button 
                (click)="themeService.setColor('color-purple')"
                class="w-10 h-10 rounded-full bg-gradient-to-r from-[#673AB7] to-[#512DA8] shadow-md hover:scale-110 transition-transform flex items-center justify-center ring-offset-2 ring-[#673AB7]"
                [class.ring-2]="themeService.currentColor() === 'color-purple'"
              >
                <svg *ngIf="themeService.currentColor() === 'color-purple'" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
              </button>
              
              <!-- Blue -->
              <button 
                (click)="themeService.setColor('color-blue')"
                class="w-10 h-10 rounded-full bg-gradient-to-r from-[#1e3c72] to-[#2a5298] shadow-md hover:scale-110 transition-transform flex items-center justify-center ring-offset-2 ring-[#1e3c72]"
                [class.ring-2]="themeService.currentColor() === 'color-blue'"
              >
                <svg *ngIf="themeService.currentColor() === 'color-blue'" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
              </button>

              <!-- Green -->
              <button 
                (click)="themeService.setColor('color-green')"
                class="w-10 h-10 rounded-full bg-gradient-to-r from-[#11998e] to-[#38ef7d] shadow-md hover:scale-110 transition-transform flex items-center justify-center ring-offset-2 ring-[#11998e]"
                [class.ring-2]="themeService.currentColor() === 'color-green'"
              >
                <svg *ngIf="themeService.currentColor() === 'color-green'" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
              </button>

              <!-- Red -->
              <button 
                (click)="themeService.setColor('color-red')"
                class="w-10 h-10 rounded-full bg-gradient-to-r from-[#cb2d3e] to-[#ef473a] shadow-md hover:scale-110 transition-transform flex items-center justify-center ring-offset-2 ring-[#cb2d3e]"
                [class.ring-2]="themeService.currentColor() === 'color-red'"
              >
                <svg *ngIf="themeService.currentColor() === 'color-red'" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
              </button>

              <!-- Orange -->
              <button 
                (click)="themeService.setColor('color-orange')"
                class="w-10 h-10 rounded-full bg-gradient-to-r from-[#f12711] to-[#f5af19] shadow-md hover:scale-110 transition-transform flex items-center justify-center ring-offset-2 ring-[#f12711]"
                [class.ring-2]="themeService.currentColor() === 'color-orange'"
              >
                <svg *ngIf="themeService.currentColor() === 'color-orange'" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ThemeSettingsComponent {
  isOpen = false;
  themeService = inject(ThemeService);
}
