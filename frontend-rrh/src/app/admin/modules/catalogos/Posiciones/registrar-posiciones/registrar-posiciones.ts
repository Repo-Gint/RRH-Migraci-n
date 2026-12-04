import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { PosicionesService } from '../../../../services/api/posiciones/posiciones';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';


@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-posiciones',
  styleUrl: './registrar-posiciones.css',
  templateUrl: './registrar-posiciones.html',
})
export class RegistrarPosiciones implements OnInit {
  @Input() pkPosiciones: number | null = null;

  protected formPosiciones!: FormGroup;

  constructor(
    private modal:      ModalService,
    private ch:         ChangeDetectorRef,
    private fb:         FormBuilder,
    private messages:   MessagesService,
    private posiciones: PosicionesService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messages.mensajeEsperar();

    this.crearFormPosiciones();
    if (this.pkPosiciones != null) {
      await this.obtenerDetallePosiciones(this.pkPosiciones);
    }

    this.messages.cerrarMensajes();
  }

  protected crearFormPosiciones(): void {
    this.formPosiciones = this.fb.group({
      code:        [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      position_es: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
      position_en: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:        [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });
  }

  public async obtenerDetallePosiciones(pkPosiciones: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.posiciones.obtenerDetallePosiciones(pkPosiciones)
    );
    const posiciones = respuesta.posiciones;

    if (posiciones) {
      this.formPosiciones.patchValue({
        code:        posiciones.code,
        position_es: posiciones.position_es,
        position_en: posiciones.position_en,
        slug:        posiciones.slug
      });
      this.formPosiciones.markAsPristine();
    }
  }

  protected registrarPosiciones(): void {
    if (this.formPosiciones.invalid) {
      this.formPosiciones.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro de la posición?', 'question', 'Registrar Posición'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      try {
        const respuesta: any = await firstValueFrom(
          this.posiciones.registrarPosiciones(this.formPosiciones.value)
        );
        this.pkPosiciones = respuesta.pkPosiciones;
        this.ch.markForCheck();
        await this.obtenerDetallePosiciones(respuesta.pkPosiciones);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al registrar la posición.', 'error');
      }
    });
  }

  protected actualizarPosiciones(): void {
    if (this.formPosiciones.invalid) {
      this.formPosiciones.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización de la Posición?', 'question', 'Actualizar Posición'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkPosiciones: this.pkPosiciones,
        posiciones:   this.formPosiciones.value
      };

      try {
        const respuesta: any = await firstValueFrom(
          this.posiciones.actualizarPosiciones(data)
        );
        await this.obtenerDetallePosiciones(this.pkPosiciones!);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('error', 'error');
      }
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

    this.messages.mensajeConfirmacionCustom('¿Está seguro de cerrar sin guardar cambios?', 'question', 'Cancelar operación'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.modal.cerrarModal();
    });
  }
}