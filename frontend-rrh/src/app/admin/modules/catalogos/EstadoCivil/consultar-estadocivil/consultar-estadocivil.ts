import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EstadoCivilService } from '../../../../services/api/estadoCivil/estado-civil';
import { RegistrarEstadocivil } from '../registrar-estadocivil/registrar-estadocivil';
import { Paginacion, TablaCatalogoGlobal } from '../../../../components/tabla-catalogo-global/tabla-catalogo-global';

@Component({
  imports: [CommonModule, TablaCatalogoGlobal],
  standalone: true,
  selector: 'app-consultar-estadocivil',
  styleUrl: './consultar-estadocivil.css',
  templateUrl: './consultar-estadocivil.html',
})
export class ConsultarEstadocivil {
  protected paginadorEstadoCivil: any = null;
  protected datosPaginados: any[] = [];

  constructor(
    private modal:       ModalService,
    private messages:    MessagesService,
    private ch:          ChangeDetectorRef,
    private estadocivil: EstadoCivilService
  ) {}

  public obtenerListaestadoCivil(evento: { paginacion: Paginacion; mostrarLoader: boolean }): void {
    if (evento.mostrarLoader) this.messages.mensajeEsperar();

    this.estadocivil.obtenerListaestadoCivil(evento.paginacion).subscribe({
      next: (respuesta) => {
        this.paginadorEstadoCivil = respuesta.estadocivil;
        if (evento.mostrarLoader) this.messages.cerrarMensajes();
        this.ch.markForCheck();
      },
      error: () => {
        if (evento.mostrarLoader) {
          this.messages.cerrarMensajes();
          this.messages.mensajeGenerico('Error al obtener información de Estado Civil', 'error');
        }
      }
    });
  }

  public abrirModalRegistrarEstadoCivil(pkestadoCivil: number): void {
    this.modal.abrirModalConComponente(RegistrarEstadocivil, { pkestadoCivil }, 'md-modal');
  }
}