import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { TipoEmpleadoService } from '../../../../services/api/tipoempleado/tipoempleado';
import { RegistrarTipoempleado } from '../registrar-tipoempleado/registrar-tipoempleado';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-tipoempleado',
  styleUrl: './consultar-tipoempleado.css',
  templateUrl: './consultar-tipoempleado.html',
})
export class ConsultarTipoempleado {
  @ViewChild(TablaCatalogoGlobal) tabla!: TablaCatalogoGlobal;
  protected paginadorTipoEmpleado: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:         ModalService,
    private ch:            ChangeDetectorRef,
    private messages:      MessagesService,
    private tipoempleados: TipoEmpleadoService
  ) {}

  public obtenerListatipoEmpleado(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.tipoempleados.obtenerListatipoEmpleado(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorTipoEmpleado = respuesta.tipoempleado;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de Tipo empleado', 'error');
        }
      }
    });
  }

  protected cambiarStatus(tipoempleado: any): void {
    const estaActivo = Number(tipoempleado.active) === 1 || tipoempleado.active === true || String(tipoempleado.estado).toLowerCase() === 'activo';
    const accion = estaActivo ? 'inactivar' : 'activar';
    const titulo = estaActivo ? 'Inactivar tipo empleado' : 'Activar tipo empleado';

    this.messages.mensajeConfirmacionCustom(
      `¿Está seguro de ${accion} el tipo empleado?`, 'question', titulo
    ).then(res => {
      if (!res.isConfirmed) return;

      this.messages.mensajeEsperar();
      this.tipoempleados.cambiarStatusTipoEmpleado(tipoempleado.id_type_employee).subscribe({
        next: (respuesta) => {
          this.tabla.refrescar();
          this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
        },
        error: () => {
          this.messages.mensajeGenerico('Error al cambiar el estatus del tipo empleado', 'error');
        }
      });
    });
  }

  public abrirModalRegistrarTipoempleado(pkTipoempleado: number): void {
    this.modal.abrirModalConComponente(RegistrarTipoempleado, { pkTipoempleado }, 'md-modal');
  }
}