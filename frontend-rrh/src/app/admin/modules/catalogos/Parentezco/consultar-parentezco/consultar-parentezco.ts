import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { MessagesService } from '../../../../services/messages/messages';
import { ParentezcoService } from '../../../../services/api/parentezco/parentezco';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';
import { RegistrarParentezco } from '../registrar-parentezco/registrar-parentezco';
import { ModalService } from '../../../../services/modal/modal';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-parentezco',
  styleUrl: './consultar-parentezco.css',
  templateUrl: './consultar-parentezco.html',
})
export class ConsultarParentezco {
  @ViewChild(TablaCatalogoGlobal) tabla!: TablaCatalogoGlobal;
  protected paginadorParentezco: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:      ModalService,
    private ch:         ChangeDetectorRef,
    private messages:   MessagesService,
    private parentezco: ParentezcoService
  ) {}

  public obtenerListaParentezco(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.parentezco.obtenerListaParentezco(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorParentezco = respuesta.parentezco;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de Parentesco', 'error');
        }
      }
    });
  }

  protected cambiarStatus(parentezco: any): void {
    const estaActivo = Number(parentezco.active) === 1 || parentezco.active === true || String(parentezco.estado).toLowerCase() === 'activo';
    const accion = estaActivo ? 'inactivar' : 'activar';
    const titulo = estaActivo ? 'Inactivar parentesco' : 'Activar parentesco';

    this.messages.mensajeConfirmacionCustom(
      `¿Está seguro de ${accion} el parentesco?`, 'question', titulo
    ).then(res => {
      if (!res.isConfirmed) return;

      this.messages.mensajeEsperar();
      this.parentezco.cambiarStatusParentezco(parentezco.id_relationships).subscribe({
        next: (respuesta) => {
          this.tabla.refrescar();
          this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
        },
        error: () => {
          this.messages.mensajeGenerico('Error al cambiar el estatus del parentesco', 'error');
        }
      });
    });
  }

  public abrirModalRegistrarParentezco(pkParentezco: number): void {
    this.modal.abrirModalConComponente(RegistrarParentezco, { pkParentezco }, 'md-modal');
  }
}