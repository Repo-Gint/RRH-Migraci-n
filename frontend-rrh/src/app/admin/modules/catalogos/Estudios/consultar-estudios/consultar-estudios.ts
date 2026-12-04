import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EstudiosService } from '../../../../services/api/estudios/estudios';
import { RegistrarEstudios } from '../registrar-estudios/registrar-estudios';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-estudios',
  styleUrl: './consultar-estudios.css',
  templateUrl: './consultar-estudios.html',
})
export class ConsultarEstudios {
  protected paginadorEstudios: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:    ModalService,
    private ch:       ChangeDetectorRef,
    private messages: MessagesService,
    private estudios: EstudiosService
  ) {}

  public obtenerListaEstudios(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.estudios.obtenerListaEstudios(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorEstudios = respuesta.estudios;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de Estudios Académicos', 'error');
        }
      }
    });
  }

  public abrirModalRegistrarEstudios(pkEstudios: number): void {
    this.modal.abrirModalConComponente(RegistrarEstudios, { pkEstudios }, 'md-modal');
  }
}