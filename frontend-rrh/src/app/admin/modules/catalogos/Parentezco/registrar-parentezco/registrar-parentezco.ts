import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { ParentezcoService } from '../../../../services/api/parentezco/parentezco';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-registrar-parentezco',
  styleUrl: './registrar-parentezco.css',
  templateUrl: './registrar-parentezco.html',
})
export class RegistrarParentezco {
  @Input () pkParentezco: any = [];

  protected formParentezco!: FormGroup

  constructor(
    private modal:       ModalService,
    private ch:          ChangeDetectorRef,
    private fb:          FormBuilder,
    private messages:    MessagesService,
    private parentezcos: ParentezcoService
  ) {} 

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();

    this.crearFormParentezco();
    if(this.pkParentezco != null) await this.obtenerDetalleParentezco(this.pkParentezco);

    this.messages.cerrarMensajes();
  }

  protected campoEsInvalido(nombreCampo: string): boolean {
    const campo = this.formParentezco.get(nombreCampo);
    return !!(campo && campo.invalid && (campo.touched || campo.dirty));
  }

  protected campoEsValido(nombreCampo: string): boolean {
    const campo = this.formParentezco.get(nombreCampo);
    return !!(campo && campo.valid && (campo.touched || campo.dirty));
  }

  protected obtenerMensajeError(nombreCampo: string): string {
    const campo = this.formParentezco.get(nombreCampo);
    if (!campo || !campo.errors) return '';

    if (campo.errors['required']) return 'Este campo es obligatorio.';
    if (campo.errors['pattern']) return 'Contiene caracteres no permitidos.';
    return 'Campo inválido.';
  }

  protected crearFormParentezco() {
    this.formParentezco = this.fb.group({
      relationships: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:          [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    })
  }

  public async obtenerDetalleParentezco(pkParentezco: number): Promise<any> {
    return this.parentezcos.obtenerDetalleParentezco(pkParentezco).toPromise().then(
      respuesta => {
        const parentezcos = respuesta.parentezco;
        this.formParentezco.get('relationships')?.setValue(parentezcos.relationships);
        this.formParentezco.get('slug')?.setValue(parentezcos.slug);
      }
    );
  }

  protected registrarParentezco(): void {
    if (this.formParentezco.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con el registro del Parentezco?', 'question', 'Registrar Parentezco').then(
      res => {
        if(!res.isConfirmed) return;
        this.messages.mensajeEsperar();

        const parentezcos: any = this.formParentezco.value;

        this.parentezcos.registrarParentezco(parentezcos).toPromise().then(
          respuesta => {
            this.pkParentezco = respuesta.pkParentezco;
            this.ch.markForCheck();
            this.obtenerDetalleParentezco(respuesta.pkParentezco);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al registrar el parentezco.', 'error');
          }
        )
      }
    );
  }

  protected actualizarParentezco(): void {
    if(this.formParentezco.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Los campos requeridos están marcados con un *');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con la actualización del Parentezco?', 'question', 'Actualizar Parentezco').then(
      res => {
        if(!res.isConfirmed) return;
        this.messages.mensajeEsperar();

        const data: any = {
          pkParentezco: this.pkParentezco,
          parentezcos: this.formParentezco.value
        };

        this.parentezcos.actualizarParentezco(data).toPromise().then(
          respuesta => {
            this.obtenerDetalleParentezco(this.pkParentezco);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al actualizar el parentezco.', 'error', 'Error interno');
          }
        )
      }
    )
  }

  get cambiosForm(): boolean {
    return this.formParentezco.dirty;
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
