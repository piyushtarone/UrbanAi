import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gamification-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gamification-section.html',
  styleUrls: ['./gamification-section.scss']
})
export class GamificationSectionComponent {
  badges = [
    { name: 'City Guardian', level: 'Gold', icon: '🛡️', color: 'text-yellow-400' },
    { name: 'Eco Warrior', level: 'Silver', icon: '🌿', color: 'text-green-400' },
    { name: 'Road Master', level: 'Platinum', icon: '🛣️', color: 'text-blue-400' },
    { name: 'Impact Hero', level: 'Elite', icon: '⚡', color: 'text-purple-400' }
  ];
}
