import { Component } from '@angular/core';

@Component({
  selector: 'app-issues-create',
  standalone: true,
  template: `
    <div class="max-w-2xl mx-auto space-y-6">
      <h1 class="text-2xl font-bold text-textMain tracking-wide">Report New Issue</h1>
      
      <div class="bg-card rounded-xl border border-border p-6">
        <form class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-textMain mb-1">Issue Title</label>
            <input type="text" placeholder="E.g. Large pothole on 5th Ave" class="w-full bg-background border border-border text-textMain rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-textMain mb-1">Category</label>
            <select class="w-full bg-background border border-border text-textMain rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors">
              <option>Infrastructure (Roads, Bridges)</option>
              <option>Utilities (Water, Power)</option>
              <option>Sanitation</option>
              <option>Public Safety</option>
            </select>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-textMain mb-1">Description</label>
            <textarea rows="4" placeholder="Provide more details..." class="w-full bg-background border border-border text-textMain rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-textMain mb-1">Photo Evidence (Optional)</label>
            <div class="border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center text-textMuted hover:border-primary/50 transition-colors cursor-pointer bg-background">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              <span class="text-sm font-medium">Click to upload or drag and drop</span>
              <span class="text-xs mt-1">SVG, PNG, JPG or GIF (max. 5MB)</span>
            </div>
          </div>
          
          <div class="pt-4 flex justify-end space-x-3">
            <button type="button" class="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium text-textMain hover:bg-border transition-colors">Cancel</button>
            <button type="submit" class="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20">Submit Report</button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class IssuesCreateComponent {}
