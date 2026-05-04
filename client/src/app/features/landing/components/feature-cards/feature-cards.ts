import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feature-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feature-cards.html',
  styleUrl: './feature-cards.scss'
})
export class FeatureCardsComponent {
  features = [
    {
      icon: 'insights',
      title: 'Real-Time Insights',
      description: 'Streaming civic signals turned into actionable intelligence the moment they happen.'
    },
    {
      icon: 'reporting',
      title: 'Issue Reporting',
      description: 'Citizens report problems in seconds with location, photos, and category tagging.'
    },
    {
      icon: 'mapping',
      title: 'Smart Mapping',
      description: 'Interactive heatmaps and clusters reveal where attention is needed most.'
    },
    {
      icon: 'transparency',
      title: 'Data Transparency',
      description: 'Every report, status change, and resolution is open and auditable.'
    }
  ];
}
