import { Component } from '@angular/core';

@Component({
  selector: 'app-map-placeholder',
  standalone: true,
  imports: [],
  template: `
    <div class="w-full h-full bg-card rounded-xl border border-border flex items-center justify-center p-6 relative overflow-hidden">
      <div class="absolute inset-0 opacity-20" style="background-image: radial-gradient(#334155 1px, transparent 1px); background-size: 20px 20px;"></div>
      <div class="z-10 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-primary/50 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
        <h3 class="text-xl font-bold text-textMain mb-2">Live City Map</h3>
        <p class="text-textMuted text-sm max-w-sm mx-auto">Map container placeholder. Ready for Google Maps or Mapbox integration.</p>
        <button class="mt-4 px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors">
          Initialize Map Service
        </button>
      </div>
    </div>
  `
})
export class MapPlaceholderComponent {}
