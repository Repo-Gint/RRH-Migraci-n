import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { ComprobanteEstudiosService } from '../../../../services/api/comprobanteEstudios/comprobante-estudios';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';

@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-comprobanteestudios',
  styleUrl: './registrar-comprobanteestudios.css',
  templateUrl: './registrar-comprobanteestudios.html',
})
export class RegistrarComprobanteestudios {
  @Input() pkcomprobanteEstudios: any = null;
  protected formcomprobanteEstudios!: FormGroup;

  constructor(
    private modal:               ModalService,
    private ch:                  ChangeDetectorRef,
    private fb:                  FormBuilder,
    private messages:            MessagesService,
    private comprobanteestudios: ComprobanteEstudiosService
  ) {}

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();
    this.crearFormComprobanteEstudios();
    if (this.pkcomprobanteEstudios != null) await this.obtenerDetallecomprobanteEstudios(this.pkcomprobanteEstudios);
    this.messages.cerrarMensajes();
  }

  protected crearFormComprobanteEstudios(): void {
    this.formcomprobanteEstudios = this.fb.group({
      proof_of_study: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      slug:           [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
    });
  }

  public async obtenerDetallecomprobanteEstudios(pkcomprobanteEstudios: number): Promise<any> {
    return this.comprobanteestudios.obtenerDetallecomprobanteEstudios(pkcomprobanteEstudios).toPromise().then(
      respuesta => {
        const comprobanteestudios = respuesta.comprobanteestudios;
        this.formcomprobanteEstudios.get('proof_of_study')?.setValue(comprobanteestudios.proof_of_study);
        this.formcomprobanteEstudios.get('slug')?.setValue(comprobanteestudios.slug);
        this.formcomprobanteEstudios.markAsPristine();
      }
    );
  }

  protected registrarcomprobanteEstudios(): void {
    if (this.formcomprobanteEstudios.invalid) {
      this.formcomprobanteEstudios.markAllAsTouched();
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro de Comprobante de Estudio?',
      'question',
      'Registrar Comprobante de Estudio'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      this.comprobanteestudios.registrarcomprobanteEstudios(this.formcomprobanteEstudios.value).toPromise().then(
        respuesta => {
          this.pkcomprobanteEstudios = respuesta.pkcomprobanteEstudios;
          this.ch.markForCheck();
          this.obtenerDetallecomprobanteEstudios(respuesta.pkcomprobanteEstudios).then(() => {
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          });
        },
        () => this.messages.mensajeGenerico('Ocurrió un error al registrar el comprobante de estudio.', 'error', 'Error interno')
      );
    });
  }

  protected actualizarcomprobanteEstudios(): void {
    if (this.formcomprobanteEstudios.invalid) {
      this.formcomprobanteEstudios.markAllAsTouched();
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización de Comprobante de Estudio?',
      'question',
      'Actualizar Comprobante de Estudio'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkcomprobanteEstudios: this.pkcomprobanteEstudios,
        comprobanteestudios:   this.formcomprobanteEstudios.value
      };

      this.comprobanteestudios.actualizarcomprobanteEstudios(data).toPromise().then(
        respuesta => {
          this.obtenerDetallecomprobanteEstudios(this.pkcomprobanteEstudios).then(() => {
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          });
        },
        () => this.messages.mensajeGenerico('Ocurrió un error al actualizar el comprobante de estudio.', 'error', 'Error interno')
      );
    });
  }

  public cerrarModal(): void {
    if (!this.formcomprobanteEstudios.dirty) {
      this.modal.cerrarModal();
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de cerrar sin guardar cambios?',
      'question',
      'Cancelar registro'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.modal.cerrarModal();
    });
  }
}