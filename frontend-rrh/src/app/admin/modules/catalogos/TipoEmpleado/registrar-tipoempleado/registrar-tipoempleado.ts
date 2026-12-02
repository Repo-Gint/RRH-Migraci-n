import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { TipoEmpleadoService } from '../../../../services/api/tipoempleado/tipoempleado';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-registrar-tipoempleado',
  styleUrl: './registrar-tipoempleado.css',
  templateUrl: './registrar-tipoempleado.html',
})
export class RegistrarTipoempleado {
  @Input () pkTipoempleado: any = [];

  protected formTipoempleado!: FormGroup

  constructor (
    private modal:         ModalService,
    private messages:      MessagesService,
    private ch:            ChangeDetectorRef,
    private fb:            FormBuilder,
    private tipoempleados: TipoEmpleadoService
  ) {}

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();

    this.crearFormTipoempleado();
    if(this.pkTipoempleado != null) await this.obtenerDetalletipoEmpleado(this.pkTipoempleado);

    this.messages.cerrarMensajes();
  }

  protected campoEsInvalido(nombreCampo: string): boolean {
    const campo = this.formTipoempleado.get(nombreCampo);
    return !!(campo && campo.invalid && (campo.touched || campo.dirty));
  }

  protected campoEsValido(nombreCampo: string): boolean {
    const campo = this.formTipoempleado.get(nombreCampo);
    return !!(campo && campo.valid && (campo.touched || campo.dirty));
  }

  protected obtenerMensajeError(nombreCampo: string): string {
    const campo = this.formTipoempleado.get(nombreCampo);
    if (!campo || !campo.errors) return '';

    if (campo.errors['required']) return 'Este campo es obligatorio.';
    if (campo.errors['pattern']) return 'Contiene caracteres no permitidos.';
    return 'Campo inválido.';
  }

  protected crearFormTipoempleado() {
    this.formTipoempleado = this.fb.group({
      type_employee: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
      slug:          [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
    })
  }

  public async obtenerDetalletipoEmpleado(pkTipoempleado: number): Promise<any> {
    return this.tipoempleados.obtenerDetalletipoEmpleado(pkTipoempleado).toPromise().then(
      respuesta => {
        const tipoempleados = respuesta.tipoempleado;
        this.formTipoempleado.get('type_employee')?.setValue(tipoempleados.type_employee);
        this.formTipoempleado.get('slug')?.setValue(tipoempleados.slug);
      }
    );
  }

  protected registrartipoEmpleado(): void {
    if (this.formTipoempleado.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con el registro del Tipo empleado?', 'question', 'Registrar Tipo empleado').then(
      respuesta => {
        if (!respuesta.isConfirmed) return;
        this.messages.mensajeEsperar();

        const tipoempleados: any = this.formTipoempleado.value;

        this.tipoempleados.registrartipoEmpleado(tipoempleados).toPromise().then(
          respuesta => {
            this.pkTipoempleado = respuesta .pkTipoempleado;
            this.ch.markForCheck();
            this.obtenerDetalletipoEmpleado(respuesta.pkTipoempleado);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al registrar la posición.', 'error');
          }
        )
      });
  }

  protected actualizartipoEmpleado(): void {
    if (this.formTipoempleado.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Los campos requeridos están marcados con un *');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con la actualización de la Posición?', 'question', 'Actualizar Posición').then(
      res => {
        if (!res.isConfirmed) return;
        this.messages.mensajeEsperar();

        const data: any = {
          pkTipoempleado: this.pkTipoempleado,
          tipoempleados: this.formTipoempleado.value
        };

        this.tipoempleados.actualizartipoEmpleado(data).toPromise().then(
          respuesta => {
            this.obtenerDetalletipoEmpleado(this.pkTipoempleado);
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          }, error => {
            this.messages.mensajeGenerico('Ocurrió un error al actualizar el estudio.', 'error', 'Error interno');
          }
        )
      });
  }

  get cambiosForm(): boolean {
    return this.formTipoempleado.dirty;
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
