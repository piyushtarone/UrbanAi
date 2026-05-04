import { Component } from '@angular/core';

@Component({
  selector: 'app-issues-list',
  standalone: true,
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold text-textMain tracking-wide">Issues List</h1>
        <button class="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20">
          Create New Issue
        </button>
      </div>

      <div class="bg-card rounded-xl border border-border overflow-hidden">
        <div class="p-4 border-b border-border flex gap-4">
          <div class="relative flex-1 max-w-md">
            <input type="text" placeholder="Search issues..." class="w-full bg-background border border-border text-textMain text-sm rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 absolute left-3 top-2.5 text-textMuted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <select class="bg-background border border-border text-textMain text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors">
            <option>All Statuses</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
        
        <table class="w-full text-left text-sm text-textMuted">
          <thead class="text-xs uppercase bg-background border-b border-border text-textMuted">
            <tr>
              <th scope="col" class="px-6 py-3">Issue ID</th>
              <th scope="col" class="px-6 py-3">Title</th>
              <th scope="col" class="px-6 py-3">Status</th>
              <th scope="col" class="px-6 py-3">Category</th>
              <th scope="col" class="px-6 py-3">Date</th>
              <th scope="col" class="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-border hover:bg-border/30 transition-colors">
              <td class="px-6 py-4 font-medium text-textMain">#ISS-001</td>
              <td class="px-6 py-4">Pothole on Main St</td>
              <td class="px-6 py-4"><span class="px-2 py-1 bg-amber-500/10 text-amber-500 rounded text-xs font-medium border border-amber-500/20">In Progress</span></td>
              <td class="px-6 py-4">Infrastructure</td>
              <td class="px-6 py-4">Oct 24, 2023</td>
              <td class="px-6 py-4">
                <button class="text-primary hover:text-blue-400 font-medium text-xs">View</button>
              </td>
            </tr>
            <tr class="border-b border-border hover:bg-border/30 transition-colors">
              <td class="px-6 py-4 font-medium text-textMain">#ISS-002</td>
              <td class="px-6 py-4">Broken Streetlight</td>
              <td class="px-6 py-4"><span class="px-2 py-1 bg-purple-500/10 text-purple-500 rounded text-xs font-medium border border-purple-500/20">Pending</span></td>
              <td class="px-6 py-4">Electrical</td>
              <td class="px-6 py-4">Oct 23, 2023</td>
              <td class="px-6 py-4">
                <button class="text-primary hover:text-blue-400 font-medium text-xs">View</button>
              </td>
            </tr>
            <tr class="hover:bg-border/30 transition-colors">
              <td class="px-6 py-4 font-medium text-textMain">#ISS-003</td>
              <td class="px-6 py-4">Fallen Tree</td>
              <td class="px-6 py-4"><span class="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs font-medium border border-emerald-500/20">Resolved</span></td>
              <td class="px-6 py-4">Landscaping</td>
              <td class="px-6 py-4">Oct 21, 2023</td>
              <td class="px-6 py-4">
                <button class="text-primary hover:text-blue-400 font-medium text-xs">View</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class IssuesListComponent {}
