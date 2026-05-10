import { Component, AfterViewInit, PLATFORM_ID, Inject, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NavbarComponent } from '../../components/navbar/navbar';
import { HeroSectionComponent } from '../../components/hero-section/hero-section';
import { AnalyticsSectionComponent } from '../../components/analytics-section/analytics-section';
import { LiveCityComponent } from '../../components/live-city/live-city';
import { ProblemSectionComponent } from '../../components/problem-section/problem-section';
import { SolutionSectionComponent } from '../../components/solution-section/solution-section';
import { ReportingDemoSectionComponent } from '../../components/reporting-demo-section/reporting-demo-section';
import { GamificationSectionComponent } from '../../components/gamification-section/gamification-section';
import { ProfileComponent } from '../../../profile/profile.component';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroSectionComponent,
    AnalyticsSectionComponent,
    LiveCityComponent,
    ProblemSectionComponent,
    SolutionSectionComponent,
    ReportingDemoSectionComponent,
    GamificationSectionComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements AfterViewInit {
  authService = inject(AuthService);
  
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initScrollAnimations();
    }
  }

  private initScrollAnimations(): void {
    // Reveal Section Headers
    const sections = ['problem', 'solution', 'analytics', 'live-city', 'how-it-works', 'gamification', 'take-action'];
    
    sections.forEach(id => {
      const section = document.getElementById(id);
      if (!section) return;

      const header = section.querySelector('h2');
      const subTitle = section.querySelector('div.font-mono, span.font-mono');

      if (header) {
        gsap.from(header, {
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      }

      if (subTitle) {
        gsap.from(subTitle, {
          scrollTrigger: {
            trigger: subTitle,
            start: 'top 90%',
          },
          x: -20,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out'
        });
      }

      // Animate Grid Items (Cards/Stats)
      const gridItems = section.querySelectorAll('.glass, .stat-card, .chart-box, .step-item');
      if (gridItems.length > 0) {
        gsap.from(gridItems, {
          scrollTrigger: {
            trigger: gridItems[0],
            start: 'top 80%',
          },
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power4.out'
        });
      }

      // Animate Maps
      const maps = section.querySelectorAll('app-map-view, app-animated-map-preview, .map-container');
      maps.forEach(map => {
        gsap.from(map, {
          scrollTrigger: {
            trigger: map,
            start: 'top 75%',
          },
          scale: 0.95,
          opacity: 0,
          duration: 1.5,
          ease: 'expo.out'
        });
      });
    });

    // Special Hero Animation
    gsap.from('.hero-content > *', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.5
    });
  }
}
