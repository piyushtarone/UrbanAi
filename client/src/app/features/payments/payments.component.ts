import { Component } from '@angular/core';

@Component({
  selector: 'app-payments',
  standalone: true,
  template: `
    <div class="space-y-6 max-w-4xl mx-auto">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold text-textMain tracking-wide">Payments & Contributions</h1>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Make Contribution Card -->
        <div class="bg-card rounded-xl border border-border p-6 relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
          <h2 class="text-lg font-semibold text-textMain mb-4">Make a Contribution</h2>
          <p class="text-sm text-textMuted mb-6">Support community projects and infrastructure improvements.</p>
          
          <form class="space-y-4 relative z-10">
            <div>
              <label class="block text-sm font-medium text-textMain mb-1">Amount ($)</label>
              <input type="number" placeholder="50.00" class="w-full bg-background border border-border text-textMain rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors">
            </div>
            <div>
              <label class="block text-sm font-medium text-textMain mb-1">Project Fund</label>
              <select class="w-full bg-background border border-border text-textMain rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors">
                <option>General City Maintenance</option>
                <option>Parks & Recreation</option>
                <option>Road Improvements</option>
              </select>
            </div>
            <button type="submit" class="w-full py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20">
              Process Payment
            </button>
          </form>
        </div>
        
        <!-- Recent Payments -->
        <div class="bg-card rounded-xl border border-border flex flex-col h-[400px]">
          <div class="p-5 border-b border-border">
            <h2 class="text-lg font-semibold text-textMain">Recent Transactions</h2>
          </div>
          <div class="p-5 flex-1 overflow-y-auto space-y-4">
            <div class="flex items-center justify-between p-3 bg-background border border-border rounded-lg">
              <div>
                <p class="text-sm font-medium text-textMain">Parks & Rec Fund</p>
                <p class="text-xs text-textMuted">Oct 24, 2023</p>
              </div>
              <div class="text-right">
                <p class="text-sm font-bold text-emerald-500">$50.00</p>
                <p class="text-xs text-textMuted">Completed</p>
              </div>
            </div>
            
            <div class="flex items-center justify-between p-3 bg-background border border-border rounded-lg">
              <div>
                <p class="text-sm font-medium text-textMain">Utility Bill - Water</p>
                <p class="text-xs text-textMuted">Oct 15, 2023</p>
              </div>
              <div class="text-right">
                <p class="text-sm font-bold text-emerald-500">$124.50</p>
                <p class="text-xs text-textMuted">Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PaymentsComponent {}
