import { Component } from '@angular/core';
import { MapPlaceholderComponent } from '../../shared/components/map-placeholder/map-placeholder.component';

@Component({
  selector: 'app-map-view',
  standalone: true,
  imports: [MapPlaceholderComponent],
  template: `
    <div class="h-full flex flex-col space-y-4">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold text-textMain tracking-wide">City Map View</h1>
        
        <div class="flex bg-card border border-border rounded-lg p-1">
          <button class="px-3 py-1 text-sm font-medium rounded-md bg-background text-textMain shadow">Issues</button>
          <button class="px-3 py-1 text-sm font-medium rounded-md text-textMuted hover:text-textMain transition-colors">Assets</button>
          <button class="px-3 py-1 text-sm font-medium rounded-md text-textMuted hover:text-textMain transition-colors">Personnel</button>
        </div>
      </div>
      
      <div class="flex-1 rounded-xl overflow-hidden border border-border relative">
        <app-map-placeholder></app-map-placeholder>
        
        <!-- Overlay controls -->
        <div class="absolute top-4 right-4 space-y-2">
          <div class="bg-card border border-border rounded-lg p-2 shadow-lg flex flex-col space-y-2">
            <button class="p-2 text-textMain hover:bg-border rounded transition-colors"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg></button>
            <div class="w-full h-px bg-border"></div>
            <button class="p-2 text-textMain hover:bg-border rounded transition-colors"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" /></svg></button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class MapViewComponent {}
