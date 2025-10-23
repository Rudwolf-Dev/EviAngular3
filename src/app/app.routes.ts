import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./placeholder/placeholder').then((m) => m.placeholder),
  },
  {
    path: 'formularios',
    loadComponent: () => import('./formularios/formularios').then((m) => m.Formularios),
  },
];
