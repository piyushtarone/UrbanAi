import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold text-textMain tracking-wide">User Management</h1>
        <button class="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20">
          Invite User
        </button>
      </div>

      <div class="bg-card rounded-xl border border-border overflow-hidden">
        <table class="w-full text-left text-sm text-textMuted">
          <thead class="text-xs uppercase bg-background border-b border-border text-textMuted">
            <tr>
              <th scope="col" class="px-6 py-3">Name</th>
              <th scope="col" class="px-6 py-3">Role</th>
              <th scope="col" class="px-6 py-3">Status</th>
              <th scope="col" class="px-6 py-3">Last Active</th>
              <th scope="col" class="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-border hover:bg-border/30 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">JD</div>
                  <div>
                    <p class="font-medium text-textMain">Jane Doe</p>
                    <p class="text-xs text-textMuted">jane.doe&#64;city.gov</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4"><span class="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium border border-primary/20">Admin</span></td>
              <td class="px-6 py-4"><span class="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs font-medium border border-emerald-500/20">Active</span></td>
              <td class="px-6 py-4">Just now</td>
              <td class="px-6 py-4">
                <button class="text-textMuted hover:text-textMain transition-colors">Edit</button>
              </td>
            </tr>
            <!-- More rows here in real app -->
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AdminUsersComponent {}
