import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EstudiosService } from '../../../../services/api/estudios/estudios';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-registrar-estudios',
  styleUrl: './registrar-estudios.css',
  templateUrl: './registrar-estudios.html',
})
export class RegistrarEstudios {
  @Input () pkEstudios: any = [];

  protected formEstudios!: FormGroup

  constructor(
    private modal:    ModalService,
    private ch:       ChangeDetectorRef,
    private fb:       FormBuilder,
    private messages: MessagesService,
    private estudios: EstudiosService
  ) {}

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();

    this.crearFormEstudios();
    if(this.pkEstudios != null) await this.obtenerDetalleEstudios(this.pkEstudios);

    this.messages.cerrarMensajes();
  }

  protected campoEsInvalido(nombreCampo: string): boolean {
    const campo = this.formEstudios.get(nombreCampo);
    return !!(campo && campo.invalid && (campo.touched || campo.dirty));
  }

  protected campoEsValido(nombreCampo: string): boolean {
    const campo = this.formEstudios.get(nombreCampo);
    return !!(campo && campo.valid && (campo.touched || campo.dirty));
  }

  protected obtenerMensajeError(nombreCampo: string): string {
    const campo = this.formEstudios.get(nombreCampo);
    if (!campo || !campo.errors) return '';

    if (campo.errors['required']) return 'Este campo es obligatorio.';
    if (campo.errors['pattern']) return 'Contiene caracteres no permitidos.';
    return 'Campo inválido.';
  }

  protected crearFormEstudios(): void {
    this.formEstudios = this.fb.group({
      studies: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:    [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });
  }

  public async obtenerDetalleEstudios(pkEstudios: number): Promise<any> {
    return this.estudios.obtenerDetalleEstudios(pkEstudios).toPromise().then(
      respuesta => {
        const estudios = respuesta.estudios;

        this.formEstudios.get('studies')?.setValue(estudios.studies);
        this.formEstudios.get('slug')?.setValue(estudios.slug);
      }
    );
  }

  protected registrarEstudios(): void {
    if (this.formEstudios.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con el registro del Estudio?', 'question', 'Registrar Estudio').then(res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const estudios: any = this.formEstudios.value;

      this.estudios.registrarEstudios(estudios).toPromise().then(
        respuesta => {
          this.pkEstudios = respuesta.pkEstudios;
          this.ch.markForCheck();
          this.obtenerDetalleEstudios(respuesta.pkEstudios);
          this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
        }, error => {
          this.messages.mensajeGenerico('Ocurrió un error al registrar el Estudio.', 'error');
        }
      )
    });
  }

  protected actualizarEstudios(): void {
    if(this.formEstudios.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Los campos requeridos están marcados con un *');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con la actualización del Estado Civil?', 'question', 'Actualizar Estado Civil').then(
      res => {
        if(!res.isConfirmed) return;

        this.messages.mensajeEsperar();

        const data: any = {
          pkEstudios: this.pkEstudios,
          estudios: this.formEstudios.value
        };

        this.estudios.actualizarEstudios(data).toPromise().then(
          respuesta => {
            this.obtenerDetalleEstudios(this.pkEstudios);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al actualizar el estudio.', 'error', 'Error interno');
          }
        )
      }
    );
  }
  
  get cambiosForm(): boolean {
    return this.formEstudios.dirty;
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
