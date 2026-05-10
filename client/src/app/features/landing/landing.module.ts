import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingRoutingModule } from './landing.routes';
import { MapViewComponent } from '../../shared/components/map-view/map-view.component';
import { HomeComponent } from './pages/home/home';
import { HeroSectionComponent } from './components/hero-section/hero-section';
import { AnimatedMapPreviewComponent } from './components/animated-map-preview/animated-map-preview';
import { NavbarComponent } from './components/navbar/navbar';
import { LiveCityComponent } from './components/live-city/live-city';
import { ProblemSectionComponent } from './components/problem-section/problem-section';
import { SolutionSectionComponent } from './components/solution-section/solution-section';
import { ReportingDemoSectionComponent } from './components/reporting-demo-section/reporting-demo-section';
import { GamificationSectionComponent } from './components/gamification-section/gamification-section';
import { SubmissionSimulationComponent } from './components/submission-simulation/submission-simulation';
import { UserProfilePreviewComponent } from './components/user-profile-preview/user-profile-preview';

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
    LiveCityComponent,
    ProblemSectionComponent,
    SolutionSectionComponent,
    ReportingDemoSectionComponent,
    GamificationSectionComponent,
    SubmissionSimulationComponent,
    UserProfilePreviewComponent
  ]
})
export class LandingModule { }
