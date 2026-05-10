import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { filter, map, take, switchMap } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Wait until the auth service has finished its initial token check
  return authService.initialized$.pipe(
    filter(initialized => initialized === true),
    take(1),
    switchMap(() => authService.user$.pipe(
      take(1),
      map(user => {
        if (user) {
          return true;
        }
        
        // If no user after initialization, redirect to login
        router.navigate(['/login']);
        return false;
      })
    ))
  );
};
