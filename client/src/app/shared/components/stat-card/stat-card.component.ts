import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  template: `
    <div class="bg-card rounded shadow-sm border border-border/50 p-5 hover:shadow-md transition-shadow relative overflow-hidden h-full flex flex-col justify-between">
      <div class="flex items-start justify-between">
        <p class="text-[13px] font-semibold text-textMuted uppercase tracking-wide">{{title}}</p>
      </div>
      
      <div class="mt-3 flex items-end justify-between">
        <h3 class="text-3xl font-light" [class]="valueClass">{{value}}</h3>
        <div class="flex flex-col items-end">
          <span class="text-sm font-semibold" [class]="trend === 'up' ? 'text-accent' : 'text-red-500'">
            @if (trend === 'up') {
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 inline mr-0.5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clip-rule="evenodd" /></svg>
            }
            @if (trend === 'down') {
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 inline mr-0.5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            }
            {{trendValue}}
          </span>
        </div>
      </div>
    </div>
  `
})
export class StatCardComponent {
  @Input() title = '';
  @Input() value = '';
  @Input() trend: 'up' | 'down' = 'up';
  @Input() trendValue = '';
  @Input() valueClass = 'text-textMain';
}
