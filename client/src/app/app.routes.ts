import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { adminGuard } from './core/guards/admin.guard';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'citizen-report', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/issues/issues-create.component').then(m => m.IssuesCreateComponent) 
  },
  {
    path: 'issues/create', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/issues/issues-create.component').then(m => m.IssuesCreateComponent) 
  },
  {
    path: 'profile', 
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent) 
  },
  {
    path: 'login', 
    loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent) 
  },
  {
    path: 'admin/login',
    loadComponent: () => import('./features/admin/login/admin-login.component').then(m => m.AdminLoginComponent)
  },
  {
    path: '',
    loadChildren: () => import('./features/landing/landing.module').then(m => m.LandingModule),
    pathMatch: 'full'
  },
  {
    path: 'app', 
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { 
        path: 'dashboard', 
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
      },
      { 
        path: 'map', 
        loadComponent: () => import('./features/map/map-view.component').then(m => m.MapViewComponent) 
      },
      { 
        path: 'issues', 
        loadComponent: () => import('./features/issues/issues-list.component').then(m => m.IssuesListComponent) 
      },
      { 
        path: 'payments', 
        loadComponent: () => import('./features/payments/payments.component').then(m => m.PaymentsComponent) 
      }
    ]
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },
      { 
        path: 'users', 
        loadComponent: () => import('./features/admin/users/admin-users.component').then(m => m.AdminUsersComponent) 
      },
      { 
        path: 'analytics', 
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
      }
    ]
  },
  {
    path: 'authority',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'panel', pathMatch: 'full' },
      { 
        path: 'panel', 
        loadComponent: () => import('./features/authority/authority-panel.component').then(m => m.AuthorityPanelComponent) 
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
