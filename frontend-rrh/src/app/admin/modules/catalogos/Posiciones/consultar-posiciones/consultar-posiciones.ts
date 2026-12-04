import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { PosicionesService } from '../../../../services/api/posiciones/posiciones';
import { RegistrarPosiciones } from '../registrar-posiciones/registrar-posiciones';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-posiciones',
  styleUrl: './consultar-posiciones.css',
  templateUrl: './consultar-posiciones.html',
})
export class ConsultarPosiciones {
  protected paginadorPosiciones: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:      ModalService,
    private ch:         ChangeDetectorRef,
    private messages:   MessagesService,
    private posiciones: PosicionesService
  ) {}

  public obtenerListaPosiciones(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.posiciones.obtenerListaPosiciones(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorPosiciones = respuesta.posiciones;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de Posiciones', 'error');
        }
      }
    });
  }

  public abrirModalRegistrarPosiciones(pkPosiciones: number): void {
    this.modal.abrirModalConComponente(RegistrarPosiciones, { pkPosiciones }, 'md-modal');
  }
}