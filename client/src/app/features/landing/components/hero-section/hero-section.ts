import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimatedMapPreviewComponent } from '../animated-map-preview/animated-map-preview';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, AnimatedMapPreviewComponent],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss'
})
export class HeroSectionComponent {}
