import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService, Issue } from '../../../core/services/report.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-8 p-4 md:p-8">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-black text-white tracking-tighter">Issue <span class="text-primary">Command Center</span></h1>
          <p class="text-slate-500 font-medium">Review and triage civic reports submitted by citizens.</p>
        </div>
        <div class="flex gap-4">
          <div class="bg-white/5 border border-white/10 px-6 py-3 rounded-2xl">
            <span class="text-xs font-black uppercase text-slate-500 block mb-1">Total Pending</span>
            <span class="text-xl font-bold text-white">{{ pendingCount }}</span>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="flex gap-4 overflow-x-auto pb-2">
        <button (click)="filterStatus = 'all'" [class.bg-primary]="filterStatus === 'all'" class="px-6 py-2 rounded-xl border border-white/5 bg-white/5 text-sm font-bold whitespace-nowrap transition-all">All Reports</button>
        <button (click)="filterStatus = 'pending'" [class.bg-amber-500]="filterStatus === 'pending'" class="px-6 py-2 rounded-xl border border-white/5 bg-white/5 text-sm font-bold whitespace-nowrap transition-all">Pending</button>
        <button (click)="filterStatus = 'verified'" [class.bg-blue-500]="filterStatus === 'verified'" class="px-6 py-2 rounded-xl border border-white/5 bg-white/5 text-sm font-bold whitespace-nowrap transition-all">Verified</button>
        <button (click)="filterStatus = 'resolved'" [class.bg-emerald-500]="filterStatus === 'resolved'" class="px-6 py-2 rounded-xl border border-white/5 bg-white/5 text-sm font-bold whitespace-nowrap transition-all">Resolved</button>
      </div>

      <!-- Table Card -->
      <div class="bg-white/[0.02] border border-white/5 rounded-[32px] overflow-hidden shadow-2xl backdrop-blur-xl">
        <table class="w-full text-left text-sm border-collapse">
          <thead class="bg-white/[0.03] text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-white/5">
            <tr>
              <th class="px-8 py-6">Reporter</th>
              <th class="px-8 py-6">Issue Details</th>
              <th class="px-8 py-6">Evidence</th>
              <th class="px-8 py-6">Status</th>
              <th class="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr *ngFor="let report of filteredReports" class="hover:bg-white/[0.02] transition-colors group">
              <td class="px-8 py-6">
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {{ report.reporter?.name?.charAt(0) || '?' }}
                  </div>
                  <div>
                    <p class="font-bold text-white">{{ report.reporter?.name || 'Anonymous' }}</p>
                    <p class="text-xs text-slate-500">{{ report.reporter?.email || 'N/A' }}</p>
                  </div>
                </div>
              </td>
              <td class="px-8 py-6">
                <div class="max-w-xs">
                  <span class="text-[10px] font-black uppercase text-primary mb-1 block">{{ report.category }}</span>
                  <h4 class="font-bold text-white mb-1 group-hover:text-primary transition-colors">{{ report.title }}</h4>
                  <p class="text-xs text-slate-500 truncate">{{ report.description }}</p>
                </div>
              </td>
              <td class="px-8 py-6">
                <div class="flex -space-x-3">
                  <img *ngFor="let img of report.images?.slice(0, 3)" [src]="img" 
                       class="w-10 h-10 rounded-lg border-2 border-[#050507] object-cover shadow-lg hover:scale-110 transition-transform cursor-pointer">
                  <div *ngIf="report.images && report.images.length > 3" class="w-10 h-10 rounded-lg border-2 border-[#050507] bg-[#1a1a24] text-[10px] font-bold flex items-center justify-center text-slate-400">
                    +{{ report.images.length - 3 }}
                  </div>
                </div>
              </td>
              <td class="px-8 py-6">
                <div [ngClass]="getStatusClass(report.status)" 
                     class="px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter border inline-block">
                  {{ report.status }}
                </div>
              </td>
              <td class="px-8 py-6 text-right">
                <div class="flex justify-end gap-2">
                  <button *ngIf="report.status === 'pending'" (click)="updateStatus(report._id, 'verified')" 
                          class="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg transition-all border border-blue-500/20" title="Verify">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
                  </button>
                  <button *ngIf="report.status === 'verified' || report.status === 'pending'" (click)="updateStatus(report._id, 'resolved')" 
                          class="p-2 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg transition-all border border-emerald-500/20" title="Resolve">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </button>
                  <button *ngIf="report.status !== 'rejected'" (click)="updateStatus(report._id, 'rejected')" 
                          class="p-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white rounded-lg transition-all border border-rose-500/20" title="Reject">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        
        <!-- Empty State -->
        <div *ngIf="filteredReports.length === 0" class="py-20 text-center">
          <p class="text-slate-500 font-bold uppercase tracking-widest">No reports found in this category</p>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AdminUsersComponent implements OnInit {
  private reportService = inject(ReportService);
  
  reports: Issue[] = [];
  filterStatus: string = 'all';

  ngOnInit() {
    this.loadReports();
  }

  loadReports() {
    this.reportService.getAllReports().subscribe(res => {
      this.reports = res;
    });
  }

  get filteredReports() {
    if (this.filterStatus === 'all') return this.reports;
    return this.reports.filter(r => r.status === this.filterStatus);
  }

  get pendingCount() {
    return this.reports.filter(r => r.status === 'pending').length;
  }

  updateStatus(id: string, status: string) {
    this.reportService.updateStatus(id, status).subscribe(() => {
      this.loadReports();
    });
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'resolved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'verified': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'rejected': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  }
}
