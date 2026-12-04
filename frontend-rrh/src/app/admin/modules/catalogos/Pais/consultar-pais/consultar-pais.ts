import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { RegistrarPais } from '../registrar-pais/registrar-pais';
import { PaisesService } from '../../../../services/api/pais/pais';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-pais',
  styleUrl: './consultar-pais.css',
  templateUrl: './consultar-pais.html',
})
export class ConsultarPais {
  @ViewChild(TablaCatalogoGlobal) tabla!: TablaCatalogoGlobal;

  protected paginadorPaises: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:    ModalService,
    private messages: MessagesService,
    private ch:       ChangeDetectorRef,
    private paises:   PaisesService
  ) {}

  public obtenerListaPaises(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.paises.obtenerListaPaises(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorPaises = respuesta.paises;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de País', 'error');
        }
      }
    });
  }

  protected cambiarStatus(paises: any): void {
    const estaActivo = Number(paises.active) === 1 || paises.active === true || String(paises.estado).toLowerCase() === 'activo';
    const accion = estaActivo ? 'inactivar' : 'activar';
    const titulo = estaActivo ? 'Inactivar pais' : 'Activar pais';

    this.messages.mensajeConfirmacionCustom(
      `¿Está seguro de ${accion} el pais?`, 'question', titulo
    ).then(res => {
      if (!res.isConfirmed) return;

      this.messages.mensajeEsperar();
      this.paises.cambiarStatusPaises(paises.id_country).subscribe({
        next: (respuesta) => {
          this.tabla.refrescar();
          this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
        },
        error: () => {
          this.messages.mensajeGenerico('Error al cambiar el estatus del país', 'error');
        }
      });
    });
  }

  public abrirModalRegistrarPais(pkPaises: number): void {
    this.modal.abrirModalConComponente(RegistrarPais, { pkPaises }, 'md-modal');
  }
}