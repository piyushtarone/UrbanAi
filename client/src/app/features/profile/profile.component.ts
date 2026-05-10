import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../core/services/auth.service';
import { ReportService, Issue } from '../../core/services/report.service';
import { NavbarComponent } from '../landing/components/navbar/navbar';
import { gsap } from 'gsap';

interface Certificate {
  id: string;
  title: string;
  tagline: string;
  threshold: number;
  unlocked: boolean;
  color: string;
  icon: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  authService = inject(AuthService);
  reportService = inject(ReportService);
  cdr = inject(ChangeDetectorRef);
  
  user: User | null = null;
  reports: Issue[] = [];
  isLoading = true;
  selectedCertificate: Certificate | null = null;
  showModal = false;
  
  certificates: Certificate[] = [
    { id: 'c1', title: 'First Signal', tagline: 'The journey of a thousand miles begins with a single signal.', threshold: 1, unlocked: false, color: 'from-blue-400 to-indigo-600', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { id: 'c5', title: 'Citizen Contributor', tagline: 'Dedicated to the betterment of our urban landscape.', threshold: 5, unlocked: false, color: 'from-emerald-400 to-teal-600', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { id: 'c10', title: 'Urban Guardian', tagline: 'Watching over the city with vigilance and care.', threshold: 10, unlocked: false, color: 'from-amber-400 to-orange-600', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
    { id: 'c15', title: 'Impact Maker', tagline: 'Driving real change through consistent action.', threshold: 15, unlocked: false, color: 'from-pink-400 to-rose-600', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
    { id: 'c20', title: 'City Sentinel', tagline: 'The ultimate protector of our metropolitan home.', threshold: 20, unlocked: false, color: 'from-purple-400 to-fuchsia-600', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438z' },
    { id: 'c30', title: 'Voice of the City', tagline: 'The undeniable voice that shapes our future.', threshold: 30, unlocked: false, color: 'from-cyan-400 to-blue-600', icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z' }
  ];

  ngOnInit() {
    this.authService.fetchProfile().subscribe();
    this.authService.user$.subscribe(user => {
      this.user = user;
      if (user) {
        this.checkCertificates();
        this.loadReports();
      }
    });
  }

  loadReports() {
    this.isLoading = true;
    this.reportService.getMyReports().subscribe({
      next: (reports) => {
        this.reports = reports;
        this.isLoading = false;
        this.cdr.detectChanges();
        this.animateList();
      },
      error: (err) => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  checkCertificates() {
    if (!this.user) return;
    console.log('Checking Certificates for reports:', this.user.reportsCount);
    this.certificates.forEach(c => {
      c.unlocked = (this.user?.reportsCount || 0) >= c.threshold;
      if (c.unlocked) console.log('Unlocked:', c.title);
    });
  }

  animateList() {
    setTimeout(() => {
      const items = document.querySelectorAll('.report-item');
      if (items.length > 0) {
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out'
        });
      }
    }, 50);
  }

  openCertificate(cert: Certificate) {
    if (!cert.unlocked) {
      console.warn('Certificate is not unlocked yet');
      return;
    }
    
    this.selectedCertificate = cert;
    this.showModal = true;
    this.cdr.detectChanges();
    
    setTimeout(() => {
      this.cdr.detectChanges();
      const modal = document.querySelector('.certificate-modal');
      if (modal) {
        gsap.fromTo(modal, 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.2)' }
        );
      }
    }, 100);
  }

  closeCertificate() {
    this.showModal = false;
    this.selectedCertificate = null;
    this.cdr.detectChanges();
  }

  async shareSpecificCertificate(cert: Certificate) {
    if (!this.user) return;

    const shareData = {
      title: 'UrbanAI Achievement: ' + cert.title,
      text: `I just earned the ${cert.title} rank on UrbanAI! I'm officially a recognized contributor in my city with ${this.user.reportsCount} reports filed.`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text} Check it out here: ${shareData.url}`);
        alert('Achievement link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  }

  async shareCertificate() {
    if (!this.selectedCertificate || !this.user) return;

    const shareData = {
      title: 'UrbanAI Achievement: ' + this.selectedCertificate.title,
      text: `I just earned the ${this.selectedCertificate.title} rank on UrbanAI! I've made ${this.user.reportsCount} civic reports and have an impact score of ${this.user.impactScore} XP.`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text} Check it out here: ${shareData.url}`);
        alert('Achievement link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'resolved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'verified': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'rejected': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  }

  getCategoryIcon(category: string): string {
    switch (category.toLowerCase()) {
      case 'infrastructure': return 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4';
      case 'utilities': return 'M13 10V3L4 14h7v7l9-11h-7z';
      case 'sanitation': return 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16';
      default: return 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z';
    }
  }

  getImpactLevel(): string {
    const reports = this.user?.reportsCount || 0;
    if (reports >= 30) return 'City Sentinel';
    if (reports >= 15) return 'Impact Maker';
    if (reports >= 5) return 'Urban Guardian';
    return 'Active Citizen';
  }

  getLevel(): number {
    return Math.floor((this.user?.reportsCount || 0) / 5) + 1;
  }
}
