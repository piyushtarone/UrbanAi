import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-call-to-action',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './call-to-action.html',
  styleUrl: './call-to-action.scss'
})
export class CallToActionComponent {
  authService = inject(AuthService);
}
