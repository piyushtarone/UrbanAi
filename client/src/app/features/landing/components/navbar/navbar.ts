import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-landing-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  authService = inject(AuthService);
  router = inject(Router);

  logout() {
    this.authService.logout();
  }

  goToDashboard() {
    this.authService.user$.pipe(take(1)).subscribe(user => {
      if (user?.role === 'admin') {
        this.router.navigate(['/admin/users']);
      } else {
        this.router.navigate(['/profile']);
      }
    });
  }
}
