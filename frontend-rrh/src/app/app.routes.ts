import { Routes } from '@angular/router';
import { AuthGuard } from './guards/admin-auth-guard-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then(m => m.Login)
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/home/home').then(m => m.Home),
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      {
        path: 'consulta-pais',
        loadComponent: () =>
          import('./admin/modules/catalogos/Pais/consultar-pais/consultar-pais').then(m => m.ConsultarPais)
      },
      {
        path: 'consulta-empresas',
        loadComponent: () =>
          import('./admin/modules/catalogos/Empresas/consultar-empresas/consultar-empresas').then(m => m.ConsultarEmpresas)
      },
      {
        path: 'consulta-departamentos',
        loadComponent: () =>
          import('./admin/modules/catalogos/Departamentos/consultar-departamentos/consultar-departamentos').then(m => m.ConsultarDepartamentos)
      },
      {
        path: 'consulta-estadocivil',
        loadComponent: () =>
          import('./admin/modules/catalogos/EstadoCivil/consultar-estadocivil/consultar-estadocivil').then(m => m.ConsultarEstadocivil)
      },
      {
        path: 'consulta-estudios',
        loadComponent: () =>
          import('./admin/modules/catalogos/Estudios/consultar-estudios/consultar-estudios').then(m => m.ConsultarEstudios)
      },
      {
        path: 'consulta-posiciones',
        loadComponent: () =>
          import('./admin/modules/catalogos/Posiciones/consultar-posiciones/consultar-posiciones').then(m => m.ConsultarPosiciones)
      },
      {
        path: 'consulta-tipoempleado',
        loadComponent: () =>
          import('./admin/modules/catalogos/TipoEmpleado/consultar-tipoempleado/consultar-tipoempleado').then(m => m.ConsultarTipoempleado)
      },
      {
        path: 'consulta-parentezco',
        loadComponent: () =>
          import('./admin/modules/catalogos/Parentezco/consultar-parentezco/consultar-parentezco').then(m => m.ConsultarParentezco)
      },
      {
        path: 'consulta-comprobanteestudios',
        loadComponent: () =>
          import('./admin/modules/catalogos/ComprobanteEstudios/consultar-comprobantesestudios/consultar-comprobantesestudios').then(m => m.ConsultarComprobantesestudios)
      },
      {
        path: 'consultar-empleado',
        loadComponent: () =>
          import('./admin/modules/catalogos/Empleados/consultar-empleado/consultar-empleado').then(m => m.ConsultarEmpleado)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];