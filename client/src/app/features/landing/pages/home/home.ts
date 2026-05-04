import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar';
import { HeroSectionComponent } from '../../components/hero-section/hero-section';
import { FeatureCardsComponent } from '../../components/feature-cards/feature-cards';
import { LiveCityComponent } from '../../components/live-city/live-city';
import { HowItWorksComponent } from '../../components/how-it-works/how-it-works';
import { AnalyticsSectionComponent } from '../../components/analytics-section/analytics-section';
import { TestimonialsComponent } from '../../components/testimonials/testimonials';
import { CallToActionComponent } from '../../components/call-to-action/call-to-action';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroSectionComponent,
    FeatureCardsComponent,
    LiveCityComponent,
    HowItWorksComponent,
    AnalyticsSectionComponent,
    TestimonialsComponent,
    CallToActionComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {}
