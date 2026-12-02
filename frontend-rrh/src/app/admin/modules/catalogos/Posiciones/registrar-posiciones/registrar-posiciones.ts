import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { PosicionesService } from '../../../../services/api/posiciones/posiciones';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-registrar-posiciones',
  styleUrl: './registrar-posiciones.css',
  templateUrl: './registrar-posiciones.html',
})
export class RegistrarPosiciones {
  @Input () pkPosiciones: any = [];

  protected formPosiciones!: FormGroup

  constructor (
    private modal:      ModalService,
    private ch:         ChangeDetectorRef,
    private fb:         FormBuilder,
    private messages:   MessagesService,
    private posiciones: PosicionesService
  ) {}

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();

    this.crearFormPosiciones();
    if(this.pkPosiciones != null) await this.obtenerDetallePosiciones(this.pkPosiciones);

    this.messages.cerrarMensajes();
  }

  protected campoEsInvalido(nombreCampo: string): boolean {
    const campo = this.formPosiciones.get(nombreCampo);
    return !!(campo && campo.invalid && (campo.touched || campo.dirty));
  }

  protected campoEsValido(nombreCampo: string): boolean {
    const campo = this.formPosiciones.get(nombreCampo);
    return !!(campo && campo.valid && (campo.touched || campo.dirty));
  }

  protected obtenerMensajeError(nombreCampo: string): string {
    const campo = this.formPosiciones.get(nombreCampo);
    if (!campo || !campo.errors) return '';

    if (campo.errors['required']) return 'Este campo es obligatorio.';
    if (campo.errors['pattern']) return 'Contiene caracteres no permitidos.';
    return 'Campo inválido.';
  }

  protected crearFormPosiciones() {
    this.formPosiciones = this.fb.group({
      code:        [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      position_es: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
      position_en: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:        [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    })
  }

  public async obtenerDetallePosiciones(pkPosiciones: number): Promise<any> {
    return this.posiciones.obtenerDetallePosiciones(pkPosiciones).toPromise().then(
      respuesta => {
        const posiciones = respuesta.posiciones;

        this.formPosiciones.get('code')?.setValue(posiciones.code);
        this.formPosiciones.get('position_es')?.setValue(posiciones.position_es);
        this.formPosiciones.get('position_en')?.setValue(posiciones.position_en);
        this.formPosiciones.get('slug')?.setValue(posiciones.slug);
      }
    );
  }

  protected registrarPosiciones(): void {
    if (this.formPosiciones.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con el registro de la posición?', 'question', 'Registrar Posición').then(
      res => {
        if (!res.isConfirmed) return;
        this.messages.mensajeEsperar();

        const posiciones: any = this.formPosiciones.value;

        this.posiciones.registrarPosiciones(posiciones).toPromise().then(
          respuesta => {
            this.pkPosiciones = respuesta.pkPosiciones;
            this.ch.markForCheck();
            this.obtenerDetallePosiciones(respuesta.pkPosiciones);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al registrar la posición.', 'error');
          }
        )
      });
  }

  protected actualizarPosiciones(): void {
    if (this.formPosiciones.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Los campos requeridos están marcados con un *');
      return
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con la actualización de la Posición?', 'question', 'Actualizar Posición').then(
      res => {
        if(!res.isConfirmed) return;
        this.messages.mensajeEsperar();

        const data: any = {
          pkPosiciones: this.pkPosiciones,
          posiciones: this.formPosiciones.value
        };

        this.posiciones.actualizarPosiciones(data).toPromise().then(
          respuesta => {
            this.obtenerDetallePosiciones(this.pkPosiciones);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al actualizar el estudio.', 'error', 'Error interno');
          }
        )
      });
  }

   get cambiosForm(): boolean {
    return this.formPosiciones.dirty;
  }

  public cerrarModal(): void {
    if (!this.cambiosForm) {
      this.modal.cerrarModal();
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de cerrar sin guardar cambios?',
      'question',
      'Cancelar registro'
    ).then(
      res => {
        if (!res.isConfirmed) return;

        this.modal.cerrarModal();
      }
    )
  }
}
