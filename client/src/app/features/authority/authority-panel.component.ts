import { Component } from '@angular/core';

@Component({
  selector: 'app-authority-panel',
  standalone: true,
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold text-textMain tracking-wide">Authority Task Panel</h1>
        <div class="px-3 py-1 bg-card border border-border rounded-lg text-sm text-textMuted">
          Logged in as: <span class="font-medium text-textMain">City Works Dept</span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Assigned Tasks Column -->
        <div class="bg-card rounded-xl border border-border flex flex-col h-[600px]">
          <div class="p-4 border-b border-border">
            <h2 class="font-semibold text-textMain">Assigned Issues (12)</h2>
          </div>
          <div class="flex-1 overflow-y-auto p-4 space-y-3">
            <div class="p-3 bg-background border border-primary/30 rounded-lg cursor-pointer hover:border-primary transition-colors">
              <div class="flex justify-between items-start mb-2">
                <span class="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">#ISS-001</span>
                <span class="text-xs text-textMuted">Today</span>
              </div>
              <h3 class="font-medium text-textMain text-sm">Pothole on Main St</h3>
              <p class="text-xs text-textMuted mt-1 line-clamp-2">Large pothole reported near the intersection causing traffic slowdowns.</p>
            </div>
            
            <div class="p-3 bg-background border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
              <div class="flex justify-between items-start mb-2">
                <span class="text-xs font-medium text-textMuted bg-card px-2 py-0.5 rounded border border-border">#ISS-005</span>
                <span class="text-xs text-textMuted">Yesterday</span>
              </div>
              <h3 class="font-medium text-textMain text-sm">Sidewalk repair</h3>
              <p class="text-xs text-textMuted mt-1 line-clamp-2">Tree roots breaking through pavement.</p>
            </div>
          </div>
        </div>
        
        <!-- Task Details Column -->
        <div class="lg:col-span-2 bg-card rounded-xl border border-border flex flex-col h-[600px]">
          <div class="p-6 border-b border-border flex justify-between items-center">
            <div>
              <h2 class="text-xl font-bold text-textMain">Pothole on Main St</h2>
              <p class="text-sm text-textMuted">Reported by Citizen on Oct 24, 2023</p>
            </div>
            <span class="px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-sm font-medium border border-amber-500/20">In Progress</span>
          </div>
          <div class="p-6 flex-1 overflow-y-auto">
            <h3 class="text-sm font-semibold text-textMain mb-2">Update Status</h3>
            <div class="flex space-x-3 mb-8">
              <button class="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium text-textMain hover:bg-border transition-colors">Mark Pending</button>
              <button class="px-4 py-2 bg-amber-500/10 text-amber-500 border border-amber-500/30 rounded-lg text-sm font-medium transition-colors ring-2 ring-amber-500/50">In Progress</button>
              <button class="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20">Resolve Issue</button>
            </div>
            
            <h3 class="text-sm font-semibold text-textMain mb-2">Location</h3>
            <div class="w-full h-48 bg-background border border-border rounded-lg mb-8 flex items-center justify-center text-textMuted">
              Map View Placeholder
            </div>
            
            <h3 class="text-sm font-semibold text-textMain mb-2">Work Log</h3>
            <textarea rows="3" placeholder="Add work notes..." class="w-full bg-background border border-border text-textMain rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors resize-none mb-3"></textarea>
            <div class="flex justify-end">
              <button class="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors">Add Note</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AuthorityPanelComponent {}
