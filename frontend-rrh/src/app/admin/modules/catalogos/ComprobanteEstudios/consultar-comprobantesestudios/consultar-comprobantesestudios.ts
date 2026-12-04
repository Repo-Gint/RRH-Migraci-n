import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { ComprobanteEstudiosService } from '../../../../services/api/comprobanteEstudios/comprobante-estudios';
import { RegistrarComprobanteestudios } from '../registrar-comprobanteestudios/registrar-comprobanteestudios';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-comprobantesestudios',
  styleUrl: './consultar-comprobantesestudios.css',
  templateUrl: './consultar-comprobantesestudios.html',
})
export class ConsultarComprobantesestudios {
  protected paginadorcomprobanteEstudios: any   = [];
  protected datosPaginados:               any[] = [];
  
  constructor(
    private modal:               ModalService,
    private ch:                  ChangeDetectorRef,
    private messages:            MessagesService,
    private comprobanteestudios: ComprobanteEstudiosService
  ) {}

  public obtenerListacomprobanteEstudios(evento: {paginacion: Paginacion; mostrarLoader: boolean}): void {
    if(evento.mostrarLoader) this.messages.mensajeEsperar();

    this.comprobanteestudios.obtenerListacomprobanteEstudios(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorcomprobanteEstudios = respuesta.comprobanteestudios;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      }, error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('error', 'error');
        }
      }
    });
  }

  public abrirModalRegistrarComprobanteEstudios(pkcomprobanteEstudios: number): void {
      this.modal.abrirModalConComponente(RegistrarComprobanteestudios, { pkcomprobanteEstudios }, 'md-modal');
    }
}
