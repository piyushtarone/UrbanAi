import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss'
})
export class HowItWorksComponent {
  steps = [
    {
      number: '01',
      title: 'Data Collection',
      description: 'Ingest data from IoT sensors, social feeds, and citizen reports in real-time.'
    },
    {
      number: '02',
      title: 'AI Processing',
      description: 'Our neural networks categorize and prioritize events based on urgency and impact.'
    },
    {
      number: '03',
      title: 'Actionable Insights',
      description: 'Receive optimized response plans and dispatch alerts to the right departments.'
    }
  ];
}
