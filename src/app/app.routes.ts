import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.component').then(m => m.TabsComponent),
    children: [
      { path: 'arquitectura', loadComponent: () => import('./pages/arquitectura/arquitectura.page').then(m => m.ArquitecturaPage) },
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage) },
      { path: 'alertas', loadComponent: () => import('./pages/alertas/alertas.page').then(m => m.AlertasPage) },
      { path: 'estudiantes', loadComponent: () => import('./pages/estudiantes/estudiantes.page').then(m => m.EstudiantesPage) },
      { path: '', redirectTo: 'arquitectura', pathMatch: 'full' },
    ],
  },
  { path: 'detalle-estudiante/:id', loadComponent: () => import('./pages/detalle-estudiante/detalle-estudiante.page').then(m => m.DetalleEstudiantePage) },
  { path: 'bloque1', loadComponent: () => import('./pages/bloque1/bloque1.page').then(m => m.Bloque1Page) },
  { path: 'bloque2', loadComponent: () => import('./pages/bloque2/bloque2.page').then(m => m.Bloque2Page) },
  { path: 'bloque3', loadComponent: () => import('./pages/bloque3/bloque3.page').then(m => m.Bloque3Page) },
  { path: 'bloque4', loadComponent: () => import('./pages/bloque4/bloque4.page').then(m => m.Bloque4Page) },
  { path: 'bloque5', loadComponent: () => import('./pages/bloque5/bloque5.page').then(m => m.Bloque5Page) },
  { path: 'bloque6', loadComponent: () => import('./pages/bloque6/bloque6.page').then(m => m.Bloque6Page) },
  { path: 'bloque7', loadComponent: () => import('./pages/bloque7/bloque7.page').then(m => m.Bloque7Page) },
  {
    path: 'bloque8',
    loadComponent: () => import('./pages/bloque8/bloque8.page').then( m => m.Bloque8Page)
  },
  {
    path: 'bloque9',
    loadComponent: () => import('./pages/bloque9/bloque9.page').then( m => m.Bloque9Page)
  },
  {
    path: 'bloque10',
    loadComponent: () => import('./pages/bloque10/bloque10.page').then( m => m.Bloque10Page)
  },
  { path: 'bloque8', loadComponent: () => import('./pages/bloque8/bloque8.page').then(m => m.Bloque8Page) },
  { path: 'bloque9', loadComponent: () => import('./pages/bloque9/bloque9.page').then(m => m.Bloque9Page) },
  { path: 'bloque10', loadComponent: () => import('./pages/bloque10/bloque10.page').then(m => m.Bloque10Page) },
];