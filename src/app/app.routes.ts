import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    canActivate: [authGuard]
  },
  {
    path: 'categorias',
    loadComponent: () => import('./features/categorias/categoria-list/categoria-list.component').then(m => m.CategoriaListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'categorias/nueva',
    loadComponent: () => import('./shared/entity-form/entity-form.component').then(m => m.EntityFormComponent),
    canActivate: [adminGuard],
    data: { entityType: 'categoria' }
  },
  {
    path: 'categorias/:id/editar',
    loadComponent: () => import('./shared/entity-form/entity-form.component').then(m => m.EntityFormComponent),
    canActivate: [adminGuard],
    data: { entityType: 'categoria' }
  },
  {
    path: 'productos',
    loadComponent: () => import('./features/productos/producto-list/producto-list.component').then(m => m.ProductoListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'productos/nuevo',
    loadComponent: () => import('./shared/entity-form/entity-form.component').then(m => m.EntityFormComponent),
    canActivate: [adminGuard],
    data: { entityType: 'producto' }
  },
  {
    path: 'productos/:id/editar',
    loadComponent: () => import('./shared/entity-form/entity-form.component').then(m => m.EntityFormComponent),
    canActivate: [adminGuard],
    data: { entityType: 'producto' }
  },
  {
    path: 'usuarios',
    loadComponent: () => import('./features/usuarios/usuario-list/usuario-list.component').then(m => m.UsuarioListComponent),
    canActivate: [adminGuard]
  },
  { path: '**', redirectTo: '' }
];
