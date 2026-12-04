import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { DepartamentosService } from '../../../../services/api/departamentos/departamentos';
import { RegistrarDepartamento } from '../registrar-departamento/registrar-departamento';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-departamentos',
  styleUrl: './consultar-departamentos.css',
  templateUrl: './consultar-departamentos.html',
})
export class ConsultarDepartamentos {
  @ViewChild(TablaCatalogoGlobal) tabla!: TablaCatalogoGlobal;

  protected paginadorDepartamentos: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:         ModalService,
    private messages:      MessagesService,
    private ch:            ChangeDetectorRef,
    private departamentos: DepartamentosService
  ) {}

  public obtenerListaDepartamentos(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.departamentos.obtenerListaDepartamentos(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorDepartamentos = respuesta.departamento;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de Departamentos', 'error');
        }
      }
    });
  }

  protected cambiarStatus(departamento: any): void {
    const estaActivo = Number(departamento.active) === 1 || departamento.active === true || String(departamento.estado).toLowerCase() === 'activo';
    const accion = estaActivo ? 'inactivar' : 'activar';
    const titulo = estaActivo ? 'Inactivar departamento' : 'Activar departamento';

    this.messages.mensajeConfirmacionCustom(
      `¿Está seguro de ${accion} el departamento?`, 'question', titulo
    ).then(res => {
      if (!res.isConfirmed) return;

      this.messages.mensajeEsperar();
      this.departamentos.cambiarStatusDepartamento(departamento.id_departaments).subscribe({
        next: (respuesta) => {
          this.tabla.refrescar();
          this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
        },
        error: () => {
          this.messages.mensajeGenerico('Error al cambiar el status del departamento', 'error');
        }
      });
    });
  }

  public abrirModalRegistrarDepartamentos(pkDepartamento: number): void {
    this.modal.abrirModalConComponente(RegistrarDepartamento, { pkDepartamento }, 'md-modal');
  }
}