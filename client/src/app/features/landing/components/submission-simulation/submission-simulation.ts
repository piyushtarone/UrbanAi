import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-submission-simulation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './submission-simulation.html',
  styleUrls: ['./submission-simulation.scss']
})
export class SubmissionSimulationComponent {
  viewState: 'cta' | 'login' | 'form' | 'success' = 'cta';
  
  // Dummy Form Data
  reportData = {
    location: 'Sector 12, Smart City Center',
    category: 'Infrastructure',
    description: '',
    image: null
  };

  startReporting() {
    this.viewState = 'login';
  }

  handleLogin() {
    this.viewState = 'form';
  }

  submitReport() {
    this.viewState = 'success';
    // Logic for fake approval animation is handled in the template
  }

  reset() {
    this.viewState = 'cta';
  }
}
