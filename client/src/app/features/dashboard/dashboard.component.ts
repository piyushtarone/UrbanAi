import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { MapViewComponent } from '../../shared/components/map-view/map-view.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, StatCardComponent, MapViewComponent],
  template: `
    <div class="space-y-6">
      <!-- UrbanAI Page Header matching "Architect" Theme -->
      <div class="bg-card shadow-sm border border-border/50 rounded p-6 flex flex-col md:flex-row items-start md:items-center justify-between">
        <div class="flex items-center">
          <div class="w-12 h-12 rounded bg-primary/10 flex items-center justify-center mr-4 border border-primary/20">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          </div>
          <div>
            <h1 class="text-xl font-bold text-textMain tracking-wide">Dashboard Overview</h1>
            <p class="text-sm text-textMuted mt-0.5">Real-time smart city monitoring and analytics</p>
          </div>
        </div>
        <div class="mt-4 md:mt-0 flex gap-2">
          <button class="w-10 h-10 bg-gray-800 text-white flex items-center justify-center rounded hover:bg-gray-700 transition-colors shadow shadow-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          </button>
          <button class="px-4 py-2 bg-accent text-white rounded text-sm font-bold hover:bg-emerald-500 transition-colors shadow shadow-emerald-200 flex items-center">
            Generate Report
          </button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <app-stat-card title="Total Reports" value="2,845" trend="up" trendValue="+12%"></app-stat-card>
        <app-stat-card title="Resolved Issues" value="1,492" trend="up" trendValue="+18%" valueClass="text-accent"></app-stat-card>
        <app-stat-card title="In Progress" value="843" trend="down" trendValue="-4%" valueClass="text-amber-500"></app-stat-card>
        <app-stat-card title="Pending Review" value="510" trend="up" trendValue="+2%" valueClass="text-primary"></app-stat-card>
      </div>

      <!-- Main Content Split -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Map Section -->
        <div class="lg:col-span-2 bg-card shadow-sm border border-border/50 rounded flex flex-col h-[450px]">
          <div class="p-5 border-b border-border/50">
            <h2 class="text-lg font-semibold text-textMain">Live Incident Map</h2>
          </div>
          <div class="flex-1 p-2">
            <app-map-view></app-map-view>
          </div>
        </div>
        
        <!-- Activity Panel -->
        <div class="bg-card shadow-sm border border-border/50 rounded flex flex-col h-[450px]">
          <div class="p-5 border-b border-border/50 flex justify-between items-center">
            <h2 class="text-lg font-semibold text-textMain">Recent Activity</h2>
            <button class="text-xs text-primary hover:underline">View All</button>
          </div>
          <div class="p-5 flex-1 overflow-y-auto space-y-4">
            <!-- Activity Item -->
            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 mt-2 rounded-full bg-accent"></div>
              <div>
                <p class="text-sm font-medium text-textMain">Pothole fixed on Main St.</p>
                <p class="text-[11px] text-textMuted mt-0.5">Updated 10 mins ago by City Works Dept</p>
              </div>
            </div>
            <!-- Activity Item -->
            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 mt-2 rounded-full bg-amber-500"></div>
              <div>
                <p class="text-sm font-medium text-textMain">Traffic light malfunction reported</p>
                <p class="text-[11px] text-textMuted mt-0.5">Reported 45 mins ago via App</p>
              </div>
            </div>
            <!-- Activity Item -->
            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 mt-2 rounded-full bg-primary"></div>
              <div>
                <p class="text-sm font-medium text-textMain">Water pipe inspection scheduled</p>
                <p class="text-[11px] text-textMuted mt-0.5">Assigned to Tech Team Alpha</p>
              </div>
            </div>
            <!-- Activity Item -->
            <div class="flex items-start space-x-3">
              <div class="w-2 h-2 mt-2 rounded-full bg-purple-500"></div>
              <div>
                <p class="text-sm font-medium text-textMain">New community proposal submitted</p>
                <p class="text-[11px] text-textMuted mt-0.5">Park renovation in District 4</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {}
