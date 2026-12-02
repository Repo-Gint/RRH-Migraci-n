import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MessagesService } from '../../services/messages/messages';
import { UsuariosService } from '../../services/api/usuarios/usuarios';
import { ModalService } from '../../services/modal/modal';
import { RegistrarPais } from '../../modules/catalogos/Pais/registrar-pais/registrar-pais';
import { RegistrarEmpresas } from '../../modules/catalogos/Empresas/registrar-empresas/registrar-empresas';
import { RegistrarDepartamento } from '../../modules/catalogos/Departamentos/registrar-departamento/registrar-departamento';
import { RegistrarEstadocivil } from '../../modules/catalogos/EstadoCivil/registrar-estadocivil/registrar-estadocivil';
import { RegistrarEstudios } from '../../modules/catalogos/Estudios/registrar-estudios/registrar-estudios';
import { RegistrarPosiciones } from '../../modules/catalogos/Posiciones/registrar-posiciones/registrar-posiciones';
import { RegistrarTipoempleado } from '../../modules/catalogos/TipoEmpleado/registrar-tipoempleado/registrar-tipoempleado';
import { RegistrarParentezco } from '../../modules/catalogos/Parentezco/registrar-parentezco/registrar-parentezco';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrl: './sidenav.css',
  templateUrl: './sidenav.html',
})
export class Sidenav {
    constructor (
    private usuariosService: UsuariosService,
    private modal: ModalService,
    private messages: MessagesService,
    private router: Router
  ) {}
  isMenuOpen: boolean = true; 

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  tienePermiso(permiso: string): boolean {
    // Coloca aquí tu lógica real de permisos
    return true;
  }

  protected cerrarSesion(): void{ 
    this.messages.mensajeConfirmacionCustom('¿Está seguro de cerrar sesión?', 'question', 'Cerrar sesión'
    ).then(res => {
      if (!res.isConfirmed) return;

      this.messages.mensajeEsperar();

      this.usuariosService.cerrarSesion().subscribe({
        next: (respuesta: any) => {
          this.messages.mensajeGenerico(
            respuesta.mensaje, 
            'success',
            'Cerrar sesión',
          );

          localStorage.clear();

          this.router.navigate(['/login']);
        },

        error: (error: any) => {

          this.messages.mensajeGenerico(
            error?.error?.mensaje || 'Ocurrió un error al cerrar sesión.',
            'error'
          );

          localStorage.clear();
          this.router.navigate(['/login']);
        }
      });
    });
  }

  protected abrirModalRegistrarPais(): void {
    this.modal.abrirModalConComponente(RegistrarPais, { pkPaises: null }, 'lg-modal');
  }

  protected abrirModalRegistrarEmpresas():void {
    this.modal.abrirModalConComponente(RegistrarEmpresas, {pkEmpresas: null}, 'lg-modal');
  }

  protected abrirModalRegistrarDepartamentos(): void {
    this.modal.abrirModalConComponente(RegistrarDepartamento, {pkDepartamento: null}, 'lg-modal');
  }

  protected abrirModalRegistrarEstadoCivil(): void {
    this.modal.abrirModalConComponente(RegistrarEstadocivil, {pkestadoCivil: null}, 'lg-modal');
  }

  protected abrirModalRegistrarEstudios(): void {
    this.modal.abrirModalConComponente(RegistrarEstudios, {pkEstudios: null}, 'lg-modal');
  }

  protected abrirModalRegistrarPosiciones(): void {
    this.modal.abrirModalConComponente(RegistrarPosiciones, {pkPosiciones: null}, 'lg-modal');
  } 

  protected abrirModalRegistrarTipoempleado(): void {
    this.modal.abrirModalConComponente(RegistrarTipoempleado, {pkTipoempleado: null}, 'lg-modal');
  } 

  protected abrirModalRegistrarParentezco(): void {
    this.modal.abrirModalConComponente(RegistrarParentezco, {pkParentezco: null}, 'lg-modal');
  } 
}