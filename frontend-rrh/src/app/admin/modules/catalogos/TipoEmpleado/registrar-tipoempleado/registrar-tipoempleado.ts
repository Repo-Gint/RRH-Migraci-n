import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { TipoEmpleadoService } from '../../../../services/api/tipoempleado/tipoempleado';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';

@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-tipoempleado',
  styleUrl: './registrar-tipoempleado.css',
  templateUrl: './registrar-tipoempleado.html',
})
export class RegistrarTipoempleado implements OnInit {
  @Input() pkTipoempleado: number | null = null;

  protected formTipoempleado!: FormGroup;

  constructor(
    private modal:         ModalService,
    private messages:      MessagesService,
    private ch:            ChangeDetectorRef,
    private fb:            FormBuilder,
    private tipoempleados: TipoEmpleadoService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messages.mensajeEsperar();

    this.crearFormTipoempleado();
    if (this.pkTipoempleado != null) {
      await this.obtenerDetalletipoEmpleado(this.pkTipoempleado);
    }

    this.messages.cerrarMensajes();
  }

  protected crearFormTipoempleado(): void {
    this.formTipoempleado = this.fb.group({
      type_employee: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
      slug:          [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
    });
  }

  public async obtenerDetalletipoEmpleado(pkTipoempleado: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.tipoempleados.obtenerDetalletipoEmpleado(pkTipoempleado)
    );
    const tipoempleado = respuesta.tipoempleado;

    if (tipoempleado) {
      this.formTipoempleado.patchValue({
        type_employee: tipoempleado.type_employee,
        slug:          tipoempleado.slug
      });
      this.formTipoempleado.markAsPristine();
    }
  }

  protected registrartipoEmpleado(): void {
    if (this.formTipoempleado.invalid) {
      this.formTipoempleado.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro del Tipo de Empleado?',
      'question',
      'Registrar Tipo de Empleado'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      try {
        const respuesta: any = await firstValueFrom(
          this.tipoempleados.registrartipoEmpleado(this.formTipoempleado.value)
        );
        this.pkTipoempleado = respuesta.pkTipoempleado;
        this.ch.markForCheck();
        await this.obtenerDetalletipoEmpleado(respuesta.pkTipoempleado);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al registrar el Tipo de Empleado.', 'error');
      }
    });
  }

  protected actualizartipoEmpleado(): void {
    if (this.formTipoempleado.invalid) {
      this.formTipoempleado.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización del Tipo de Empleado?',
      'question',
      'Actualizar Tipo de Empleado'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkTipoempleado: this.pkTipoempleado,
        tipoempleados:  this.formTipoempleado.value
      };

      try {
        const respuesta: any = await firstValueFrom(
          this.tipoempleados.actualizartipoEmpleado(data)
        );
        await this.obtenerDetalletipoEmpleado(this.pkTipoempleado!);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al actualizar el Tipo de Empleado.', 'error', 'Error interno');
      }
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
      'Cancelar operación'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.modal.cerrarModal();
    });
  }
}