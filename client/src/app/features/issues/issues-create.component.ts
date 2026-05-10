import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ReportService } from '../../core/services/report.service';
import { NavbarComponent } from '../landing/components/navbar/navbar';

@Component({
  selector: 'app-issues-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent],
  template: `
    <app-landing-navbar></app-landing-navbar>
    
    <div class="min-h-screen bg-[#050507] text-white pt-10 pb-20 px-6">
      <div class="max-w-3xl mx-auto">
        
        <!-- SUCCESS STATE -->
        <div *ngIf="showSuccess" class="animate-in fade-in zoom-in duration-500 py-20 text-center">
          <div class="w-24 h-24 bg-emerald-500/20 rounded-[32px] flex items-center justify-center mx-auto mb-8 border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
            <svg class="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
          </div>
          <h1 class="text-4xl font-black tracking-tighter mb-4">Report <span class="text-emerald-400">Submitted!</span></h1>
          <p class="text-slate-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
            Thank you for your contribution. Our team will verify the report shortly. You've earned <strong>+10 Impact Points</strong>!
          </p>
          <div class="flex flex-col md:flex-row items-center justify-center gap-4">
            <button routerLink="/profile" class="px-10 py-4 bg-primary text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-blue-600 transition-all w-full md:w-auto">View My Reports</button>
            <button (click)="resetForm()" class="px-10 py-4 bg-white/5 text-white rounded-2xl font-bold border border-white/10 hover:bg-white/10 transition-all w-full md:w-auto">Submit Another</button>
          </div>
        </div>

        <!-- FORM STATE -->
        <ng-container *ngIf="!showSuccess">
          <!-- Header -->
          <div class="flex items-center gap-6 mb-12">
            <button routerLink="/" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
            </button>
            <div>
              <h1 class="text-4xl font-black tracking-tighter">Report Urban <span class="text-primary italic">Issue</span></h1>
              <p class="text-slate-500 font-medium">Provide evidence to help local authorities resolve this faster.</p>
            </div>
          </div>

          <!-- Auth Guard -->
          <div *ngIf="!authService.isAuthenticated()" class="glass-premium rounded-[32px] p-10 text-center space-y-6 border border-amber-500/20 mb-10">
            <div class="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto text-amber-400">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <h2 class="text-2xl font-bold">Authentication Required</h2>
            <p class="text-slate-400 max-w-md mx-auto">Please sign in to submit official reports and earn impact points.</p>
            <button (click)="login()" class="px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-xl shadow-primary/30">Sign In with Google</button>
          </div>

          <!-- Form Container -->
          <div class="glass-premium rounded-[40px] p-8 md:p-12 border border-white/5 relative overflow-hidden" [ngClass]="{'opacity-50 pointer-events-none': !authService.isAuthenticated()}">
            <form (submit)="onSubmit()" class="space-y-10">
              
              <!-- Category & Title -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-3">
                  <label class="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Category</label>
                  <div class="relative">
                    <select [(ngModel)]="formData.category" name="category" required
                            class="w-full bg-[#121218] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all cursor-pointer font-medium">
                      <option value="Infrastructure">Roads & Infrastructure</option>
                      <option value="Utilities">Water & Utilities</option>
                      <option value="Sanitation">Sanitation & Waste</option>
                      <option value="Public Safety">Public Safety</option>
                      <option value="Green Spaces">Parks & Greenery</option>
                    </select>
                  </div>
                </div>
                
                <div class="space-y-3">
                  <label class="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Report Title</label>
                  <input type="text" [(ngModel)]="formData.title" name="title" required
                         placeholder="Short descriptive title" 
                         class="w-full bg-[#121218] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all font-medium">
                </div>
              </div>

              <!-- Description -->
              <div class="space-y-3">
                <label class="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Detailed Description</label>
                <textarea rows="4" [(ngModel)]="formData.description" name="description" required
                          placeholder="Explain the situation in detail..." 
                          class="w-full bg-[#121218] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-all resize-none font-medium"></textarea>
              </div>

              <!-- Address -->
              <div class="space-y-3">
                <div class="flex justify-between items-end mb-1">
                  <label class="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Location Address</label>
                  <button type="button" (click)="getLocation()" *ngIf="!locationCaptured"
                          class="text-[10px] font-bold text-primary hover:text-blue-400 transition-colors flex items-center gap-1">
                    <span *ngIf="isGettingLocation" class="w-3 h-3 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></span>
                    <svg *ngIf="!isGettingLocation" class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    Use GPS
                  </button>
                  <span *ngIf="locationCaptured" class="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                    Location Captured
                  </span>
                </div>
                <div class="relative">
                  <input type="text" [(ngModel)]="formData.address" name="address" required [readonly]="locationCaptured"
                         [placeholder]="locationCaptured ? 'Using precise GPS coordinates' : 'Street name, landmark, or area...'" 
                         [ngClass]="locationCaptured ? 'opacity-50 pointer-events-none' : ''"
                         class="w-full bg-[#121218] border border-white/5 rounded-2xl px-6 py-4 pl-14 focus:outline-none focus:border-primary/50 transition-all font-medium">
                  <div class="absolute left-6 top-1/2 -translate-y-1/2" [ngClass]="locationCaptured ? 'text-emerald-400' : 'text-primary'">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </div>
                  <button *ngIf="locationCaptured" type="button" (click)="resetLocation()"
                          class="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500 hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/30">
                    Clear
                  </button>
                </div>
              </div>

              <!-- Evidence Upload -->
              <div class="space-y-3">
                <div class="flex justify-between items-end mb-1">
                  <label class="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">Evidence Photos (Multiple)</label>
                  <span class="text-[10px] font-bold text-primary">{{ selectedFiles.length }}/5 Images</span>
                </div>
                
                <input #fileInput type="file" (change)="onFileSelected($event)" accept="image/*" multiple class="hidden">

                <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <!-- Existing Previews -->
                  <div *ngFor="let preview of imagePreviews; let i = index" class="relative aspect-square rounded-2xl overflow-hidden group border border-white/10 shadow-lg">
                    <img [src]="preview" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button type="button" (click)="removeImage(i)" class="p-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 rounded-xl transition-all">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>

                  <!-- Add More Button (Visible if < 5) -->
                  <div *ngIf="selectedFiles.length < 5" 
                       (click)="fileInput.click()"
                       (dragover)="onDragOver($event)"
                       (dragleave)="onDragLeave($event)"
                       (drop)="onDrop($event)"
                       [class.border-primary]="isDragging"
                       class="border-2 border-dashed border-white/5 rounded-2xl aspect-square flex flex-col items-center justify-center text-slate-500 hover:border-primary/30 transition-all cursor-pointer bg-[#121218] group">
                    <svg class="w-8 h-8 mb-2 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
                    <span class="text-[10px] font-black uppercase tracking-tighter">Add Photo</span>
                  </div>
                </div>
              </div>

              <!-- Submit -->
              <div class="pt-10">
                <button type="submit" [disabled]="isSubmitting || !authService.isAuthenticated()"
                        class="w-full py-5 bg-primary text-white rounded-3xl font-black text-lg hover:bg-blue-600 transition-all shadow-2xl shadow-primary/40 flex items-center justify-center gap-4 group">
                  <span *ngIf="isSubmitting" class="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></span>
                  {{ isSubmitting ? 'Uploading to Cloudinary...' : 'Submit Official Report' }}
                  <svg *ngIf="!isSubmitting" class="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                </button>
              </div>

            </form>
          </div>
        </ng-container>
      </div>
    </div>
  `,
  styles: [`
    .glass-premium {
      background: rgba(255, 255, 255, 0.02);
      backdrop-filter: blur(20px);
    }
    select {
      color-scheme: dark;
    }
  `]
})
export class IssuesCreateComponent {
  authService = inject(AuthService);
  reportService = inject(ReportService);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  isSubmitting = false;
  showSuccess = false;
  isDragging = false;
  isGettingLocation = false;
  locationCaptured = false;
  selectedFiles: File[] = [];
  imagePreviews: string[] = [];

  formData = {
    title: '',
    category: 'Infrastructure',
    description: '',
    address: '',
    lat: 40.7128,
    lng: -74.0060
  };

  login() {
    this.router.navigate(['/login']);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    
    const files = event.dataTransfer?.files;
    if (files) {
      this.handleFiles(files);
    }
  }

  onFileSelected(event: any) {
    const files = event.target.files;
    if (files) {
      this.handleFiles(files);
    }
  }

  handleFiles(fileList: FileList) {
    const files = Array.from(fileList);
    
    for (const file of files) {
      if (this.selectedFiles.length >= 5) break;
      if (!file.type.startsWith('image/')) continue;

      this.selectedFiles.push(file);
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreviews = [...this.imagePreviews, reader.result as string];
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(index: number) {
    this.selectedFiles.splice(index, 1);
    this.imagePreviews.splice(index, 1);
    this.imagePreviews = [...this.imagePreviews];
    this.cdr.detectChanges();
  }

  resetForm() {
    this.showSuccess = false;
    this.formData = {
      title: '',
      category: 'Infrastructure',
      description: '',
      address: '',
      lat: 40.7128,
      lng: -74.0060
    };
    this.selectedFiles = [];
    this.imagePreviews = [];
    this.locationCaptured = false;
    this.cdr.detectChanges();
  }

  resetLocation() {
    this.locationCaptured = false;
    this.formData.address = '';
    this.cdr.detectChanges();
  }

  getLocation() {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    this.isGettingLocation = true;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.formData.lat = position.coords.latitude;
        this.formData.lng = position.coords.longitude;
        this.locationCaptured = true;
        this.formData.address = 'Location captured via GPS';
        this.isGettingLocation = false;
        this.cdr.detectChanges();
      },
      (error) => {
        alert('Unable to retrieve your location. Please enter your address manually.');
        this.isGettingLocation = false;
        this.cdr.detectChanges();
      }
    );
  }

  async onSubmit() {
    if (!this.authService.isAuthenticated()) return;
    if (!this.formData.title || !this.formData.description || !this.formData.address) {
      alert('Please fill in all required fields');
      return;
    }
    
    this.isSubmitting = true;
    this.cdr.detectChanges();

    // Convert manual address to Lat/Lng using Nominatim API if GPS was not used
    if (!this.locationCaptured && this.formData.address) {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(this.formData.address)}`);
        const data = await res.json();
        if (data && data.length > 0) {
          this.formData.lat = parseFloat(data[0].lat);
          this.formData.lng = parseFloat(data[0].lon);
        } else {
          console.warn('Geocoding failed to find coordinates for address. Using default/dummy coordinates.');
        }
      } catch(e) {
        console.error('Geocoding error:', e);
      }
    }

    const postData = new FormData();
    postData.append('title', this.formData.title);
    postData.append('category', this.formData.category);
    postData.append('description', this.formData.description);
    postData.append('address', this.formData.address);
    postData.append('lat', this.formData.lat.toString());
    postData.append('lng', this.formData.lng.toString());
    
    this.selectedFiles.forEach(file => {
      postData.append('images', file);
    });

    this.reportService.submitReport(postData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.showSuccess = true;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Submission error:', err);
        const errorMsg = err.error?.error || err.error?.message || 'Submission failed. Check your connection.';
        alert(`Submission Failed: ${errorMsg}`);
      }
    });
  }
}
