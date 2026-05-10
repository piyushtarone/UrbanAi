import { Component, AfterViewInit, ElementRef, ViewChildren, QueryList, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-analytics-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics-section.html',
  styleUrls: ['./analytics-section.scss']
})
export class AnalyticsSectionComponent implements AfterViewInit {
  @ViewChildren('statNumber') statNumbers!: QueryList<ElementRef>;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initAnimations();
    }
  }

  private initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    const stats = [
      { target: 12.8, suffix: 'k' },
      { target: 42, suffix: 'm' },
      { target: 94.8, suffix: '' }
    ];

    this.statNumbers.forEach((el, index) => {
      const obj = { value: 0 };
      const stat = stats[index];
      
      gsap.to(obj, {
        value: stat.target,
        duration: 2,
        scrollTrigger: {
          trigger: el.nativeElement,
          start: 'top 85%'
        },
        onUpdate: () => {
          el.nativeElement.innerText = obj.value.toFixed(stat.target % 1 === 0 ? 0 : 1) + stat.suffix;
        }
      });
    });
  }
}
