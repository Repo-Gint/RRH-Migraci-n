import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EstadoCivilService } from '../../../../services/api/estadoCivil/estado-civil';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-registrar-estadocivil',
  styleUrl: './registrar-estadocivil.css',
  templateUrl: './registrar-estadocivil.html',
})
export class RegistrarEstadocivil {
  @Input () pkestadoCivil: any = null;

  protected formEstadoCivil!: FormGroup

  constructor(
    private modal:       ModalService,
    private ch:          ChangeDetectorRef,
    private fb:          FormBuilder,
    private messages:    MessagesService,
    private estadocivil: EstadoCivilService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messages.mensajeEsperar();

    this.crearFormEstadoCivil();
    if(this.pkestadoCivil != null) await this.obtenerDetalleestadoCivil(this.pkestadoCivil);

    this.messages.cerrarMensajes();
  }

  protected campoEsInvalido(nombreCampo: string): boolean {
    const campo = this.formEstadoCivil.get(nombreCampo);
    return !!(campo && campo.invalid && (campo.touched || campo.dirty));
  }

  protected campoEsValido(nombreCampo: string): boolean {
    const campo = this.formEstadoCivil.get(nombreCampo);
    return !!(campo && campo.valid && (campo.touched || campo.dirty));
  }

  protected obtenerMensajeError(nombreCampo: string): string {
    const campo = this.formEstadoCivil.get(nombreCampo);
    if (!campo || !campo.errors) return '';

    if (campo.errors['required']) return 'Este campo es obligatorio.';
    if (campo.errors['pattern']) return 'Contiene caracteres no permitidos.';
    return 'Campo inválido.';
  }

  protected crearFormEstadoCivil(): void {
    this.formEstadoCivil = this.fb.group({
      status: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:   [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });
  }

  public async obtenerDetalleestadoCivil(pkestadoCivil: number): Promise<any> {
    return this.estadocivil.obtenerDetalleestadoCivil(pkestadoCivil).toPromise().then(
      respuesta => {
        const estadoCivil = respuesta.estadocivil;
        
        this.formEstadoCivil.get('status')?.setValue(estadoCivil.status);
        this.formEstadoCivil.get('slug')?.setValue(estadoCivil.slug);
      }
    );
  }

  protected registrarestadoCivil(): void {
    if (this.formEstadoCivil.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con el registro del Estado Civil?', 'question', 'Registrar Estado Civil').then(res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const estadoCivil: any = this.formEstadoCivil.value;

      this.estadocivil.registrarestadoCivil(estadoCivil).toPromise().then(
        respuesta => {
          this.pkestadoCivil = respuesta.pkestadoCivil;
          this.ch.markForCheck();
          this.obtenerDetalleestadoCivil(respuesta.pkestadoCivil);
          this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
        }, error => {
          this.messages.mensajeGenerico('Ocurrió un error al registrar el Estado Civil.', 'error');
        }
      )
    });
  }

  protected actualizarestadoCivil(): void {
    if (this.formEstadoCivil.invalid){
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Los campos requeridos están marcados con un *');
      return ;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con la actualización del Estado Civil?', 'question', 'Actualizar Estado Civil').then(
      res => {
        if(!res.isConfirmed) return;

        this.messages.mensajeEsperar();

        const data: any = {
          pkestadoCivil: this.pkestadoCivil,
          estadocivil: this.formEstadoCivil.value
        };

        this.estadocivil.actualizarestadoCivil(data).toPromise().then(
          respuesta => {
            this.obtenerDetalleestadoCivil(this.pkestadoCivil);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al actualizar la empresa.', 'error', 'Error interno');
          }
        )
      }
    );
  }

  get cambiosForm(): boolean {
    return this.formEstadoCivil.dirty;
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
