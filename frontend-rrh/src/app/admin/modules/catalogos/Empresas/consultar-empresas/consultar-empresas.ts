import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EmpresasService } from '../../../../services/api/empresas/empresas';
import { RegistrarEmpresas } from '../registrar-empresas/registrar-empresas';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-empresas',
  styleUrl: './consultar-empresas.css',
  templateUrl: './consultar-empresas.html',
})
export class ConsultarEmpresas {
  @ViewChild(TablaCatalogoGlobal) tabla!: TablaCatalogoGlobal;
  protected paginadorEmpresas: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:    ModalService,
    private messages: MessagesService,
    private ch:       ChangeDetectorRef,
    private empresas: EmpresasService
  ) {}

  public obtenerListaEmpresas(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.empresas.obtenerListaEmpresas(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorEmpresas = respuesta.empresas;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de las empresas', 'error');
        }
      }
    });
  }

  protected cambiarStatus(empresa: any): void {
    const estaActivo = Number(empresa.active) === 1 || empresa.active === true || String(empresa.estado).toLowerCase() === 'activo';
    const accion = estaActivo ? 'inactivar' : 'activar';
    const titulo = estaActivo ? 'Inactivar empresa' : 'Activar empresa';

    this.messages.mensajeConfirmacionCustom(
      `¿Está seguro de ${accion} la empresa?`, 'question', titulo
    ).then(res => {
      if (!res.isConfirmed) return;

      this.messages.mensajeEsperar();
      this.empresas.cambiarStatusEmpresas(empresa.id_companies).subscribe({
        next: (respuesta) => {
          this.tabla.refrescar();
          this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
        },
        error: () => {
          this.messages.mensajeGenerico('Error al cambiar el status de la empresa', 'error');
        }
      });
    });
  }

  public abrirModalRegistrarEmpresa(pkEmpresas: number): void {
    this.modal.abrirModalConComponente(RegistrarEmpresas, { pkEmpresas }, 'md-modal');
  }
}