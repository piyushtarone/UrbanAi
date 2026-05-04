import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingRoutingModule } from './landing.routes';
import { MapViewComponent } from '../../shared/components/map-view/map-view.component';
import { HomeComponent } from './pages/home/home';
import { HeroSectionComponent } from './components/hero-section/hero-section';
import { AnimatedMapPreviewComponent } from './components/animated-map-preview/animated-map-preview';
import { NavbarComponent } from './components/navbar/navbar';
import { FeatureCardsComponent } from './components/feature-cards/feature-cards';
import { CallToActionComponent } from './components/call-to-action/call-to-action';
import { TestimonialsComponent } from './components/testimonials/testimonials';
import { HowItWorksComponent } from './components/how-it-works/how-it-works';
import { LiveCityComponent } from './components/live-city/live-city';
import { AnalyticsSectionComponent } from './components/analytics-section/analytics-section';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    LandingRoutingModule,
    MapViewComponent,
    HomeComponent,
    HeroSectionComponent,
    AnimatedMapPreviewComponent,
    NavbarComponent,
    FeatureCardsComponent,
    CallToActionComponent,
    TestimonialsComponent,
    HowItWorksComponent,
    LiveCityComponent,
    AnalyticsSectionComponent
  ]
})
export class LandingModule { }
