import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { ShellComponent } from './layout/shell.component';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent) },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'estruturas', loadComponent: () => import('./features/estruturas/estruturas-lista.component').then(m => m.EstruturasListaComponent) },
      { path: 'estruturas/nova', loadComponent: () => import('./features/estruturas/estrutura-form.component').then(m => m.EstruturaFormComponent) },
      { path: 'estruturas/:id/editar', loadComponent: () => import('./features/estruturas/estrutura-form.component').then(m => m.EstruturaFormComponent) }
    ]
  },
  { path: '**', redirectTo: '' }
];
