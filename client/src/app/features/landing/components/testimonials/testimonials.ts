import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class TestimonialsComponent {
  testimonials = [
    {
      name: 'Sarah Chen',
      role: 'City Planner, San Francisco',
      content: 'UrbanAI has transformed how we respond to civic issues. We have seen a 40% reduction in response times.',
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
      name: 'Marcus Thorne',
      role: 'Director of Infrastructure, London',
      content: 'The real-time mapping and data transparency have built immense trust with our citizens.',
      avatar: 'https://i.pravatar.cc/150?u=marcus'
    },
    {
      name: 'Elena Rodriguez',
      role: 'Mayor, Barcelona',
      content: 'A game-changer for smart city governance. It is the platform we have been waiting for.',
      avatar: 'https://i.pravatar.cc/150?u=elena'
    }
  ];
}
