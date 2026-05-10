import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-profile-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-profile-preview.html',
  styleUrls: ['./user-profile-preview.scss']
})
export class UserProfilePreviewComponent {
  stats = [
    { label: 'Reports', value: '14' },
    { label: 'Impact Score', value: '2.4k' },
    { label: 'Resolved', value: '12' },
    { label: 'Lives Saved', value: '250+' }
  ];
}
