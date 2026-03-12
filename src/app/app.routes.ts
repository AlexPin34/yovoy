import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'registro',
    loadComponent: () => import('./registro/registro.component').then((m) => m.RegistroComponent),
  },
  {
    path: 'escanear',
    loadComponent: () => import('./escanear/escanear.component').then((m) => m.EscanearComponent),
  },
  {
    path: 'saldo',
    loadComponent: () => import('./saldo/saldo.component').then((m) => m.SaldoComponent),
  },
  {
    path: 'recarga',
    loadComponent: () => import('./recarga/recarga.component').then((m) => m.RecargaComponent),
  },
   {
    path: 'usuario',
    loadComponent: () => import('./usuario/usuario.component').then((m) => m.UsuarioComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
