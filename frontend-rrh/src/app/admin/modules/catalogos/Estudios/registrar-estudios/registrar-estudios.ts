import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EstudiosService } from '../../../../services/api/estudios/estudios';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';


@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-estudios',
  styleUrl: './registrar-estudios.css',
  templateUrl: './registrar-estudios.html',
})
export class RegistrarEstudios implements OnInit {
  @Input() pkEstudios: number | null = null;

  protected formEstudios!: FormGroup;

  constructor(
    private modal:    ModalService,
    private ch:       ChangeDetectorRef,
    private fb:       FormBuilder,
    private messages: MessagesService,
    private estudios: EstudiosService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messages.mensajeEsperar();

    this.crearFormEstudios();
    if (this.pkEstudios != null) {
      await this.obtenerDetalleEstudios(this.pkEstudios);
    }

    this.messages.cerrarMensajes();
  }

  protected crearFormEstudios(): void {
    this.formEstudios = this.fb.group({
      studies: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:    [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });
  }

  public async obtenerDetalleEstudios(pkEstudios: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.estudios.obtenerDetalleEstudios(pkEstudios)
    );
    const estudios = respuesta.estudios;

    if (estudios) {
      this.formEstudios.patchValue({
        studies: estudios.studies,
        slug:    estudios.slug
      });
      this.formEstudios.markAsPristine();
    }
  }

  protected registrarEstudios(): void {
    if (this.formEstudios.invalid) {
      this.formEstudios.markAllAsTouched();
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro del Estudio?', 'question', 'Registrar Estudio'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      try {
        const respuesta: any = await firstValueFrom(
          this.estudios.registrarEstudios(this.formEstudios.value)
        );
        this.pkEstudios = respuesta.pkEstudios;
        this.ch.markForCheck();
        await this.obtenerDetalleEstudios(respuesta.pkEstudios);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al registrar el Estudio.', 'error');
      }
    });
  }

  protected actualizarEstudios(): void {
    if (this.formEstudios.invalid) {
      this.formEstudios.markAllAsTouched();
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización del Estudio?', 'question', 'Actualizar Estudio'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkEstudios: this.pkEstudios,
        estudios:   this.formEstudios.value
      };

      try {
        const respuesta: any = await firstValueFrom(
          this.estudios.actualizarEstudios(data)
        );
        await this.obtenerDetalleEstudios(this.pkEstudios!);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('error', 'error');
      }
    });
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
      '¿Está seguro de cerrar sin guardar cambios?', 'question', 'Cancelar operación'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.modal.cerrarModal();
    });
  }
}