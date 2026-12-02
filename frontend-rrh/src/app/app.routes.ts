
import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Home } from './admin/home/home';
import { AuthGuard } from './guards/admin-auth-guard-guard';
import { ConsultarPais } from './admin/modules/catalogos/Pais/consultar-pais/consultar-pais';
import { ConsultarEmpresas } from './admin/modules/catalogos/Empresas/consultar-empresas/consultar-empresas';
import { ConsultarDepartamentos } from './admin/modules/catalogos/Departamentos/consultar-departamentos/consultar-departamentos';
import { ConsultarEstadocivil } from './admin/modules/catalogos/EstadoCivil/consultar-estadocivil/consultar-estadocivil';
import { ConsultarEstudios } from './admin/modules/catalogos/Estudios/consultar-estudios/consultar-estudios';
import { ConsultarPosiciones } from './admin/modules/catalogos/Posiciones/consultar-posiciones/consultar-posiciones';
import { ConsultarTipoempleado } from './admin/modules/catalogos/TipoEmpleado/consultar-tipoempleado/consultar-tipoempleado';
import { ConsultarParentezco } from './admin/modules/catalogos/Parentezco/consultar-parentezco/consultar-parentezco';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'admin',
    component: Home,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      {
				path: 'consulta-pais',
				component: 	ConsultarPais
			},

      {
        path: 'consulta-empresas',
        component: ConsultarEmpresas
      },

      {
        path: 'consulta-departamentos',
        component: ConsultarDepartamentos
      },

      {
        path: 'consulta-estadocivil',
        component: ConsultarEstadocivil
      },

      {
        path: 'consulta-estudios',
        component: ConsultarEstudios
      },

      {
        path: 'consulta-posiciones',
        component: ConsultarPosiciones
      },

      {
        path: 'consulta-tipoempleado',
        component: ConsultarTipoempleado
      },

      {
        path: 'consulta-parentezco',
        component: ConsultarParentezco
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
