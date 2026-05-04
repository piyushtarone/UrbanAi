import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/landing/landing.module').then(m => m.LandingModule),
    pathMatch: 'full'
  },
  {
    path: '',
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
        path: 'issues/create', 
        loadComponent: () => import('./features/issues/issues-create.component').then(m => m.IssuesCreateComponent) 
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
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },
      { 
        path: 'users', 
        loadComponent: () => import('./features/admin/users/admin-users.component').then(m => m.AdminUsersComponent) 
      },
      { 
        path: 'analytics', 
        // using dashboard placeholder for analytics for now
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
      }
    ]
  },
  {
    path: 'authority',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'panel', pathMatch: 'full' },
      { 
        path: 'panel', 
        loadComponent: () => import('./features/authority/authority-panel.component').then(m => m.AuthorityPanelComponent) 
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
