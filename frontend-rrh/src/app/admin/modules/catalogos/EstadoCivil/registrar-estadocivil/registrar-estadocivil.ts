import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EstadoCivilService } from '../../../../services/api/estadoCivil/estado-civil';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';


@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-estadocivil',
  styleUrl: './registrar-estadocivil.css',
  templateUrl: './registrar-estadocivil.html',
})
export class RegistrarEstadocivil implements OnInit {
  @Input() pkestadoCivil: number | null = null;

  protected formEstadoCivil!: FormGroup;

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
    if (this.pkestadoCivil != null) {
      await this.obtenerDetalleestadoCivil(this.pkestadoCivil);
    }

    this.messages.cerrarMensajes();
  }

  protected crearFormEstadoCivil(): void {
    this.formEstadoCivil = this.fb.group({
      status: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:   [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });
  }

  public async obtenerDetalleestadoCivil(pkestadoCivil: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.estadocivil.obtenerDetalleestadoCivil(pkestadoCivil)
    );
    const estadoCivil = respuesta.estadocivil;

    if (estadoCivil) {
      this.formEstadoCivil.patchValue({
        status: estadoCivil.status,
        slug:   estadoCivil.slug
      });
      this.formEstadoCivil.markAsPristine();
    }
  }

  protected registrarestadoCivil(): void {
    if (this.formEstadoCivil.invalid) {
      this.formEstadoCivil.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro del Estado Civil?', 'question', 'Registrar Estado Civil'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      try {
        const respuesta: any = await firstValueFrom(
          this.estadocivil.registrarestadoCivil(this.formEstadoCivil.value)
        );
        this.pkestadoCivil = respuesta.pkestadoCivil;
        this.ch.markForCheck();
        await this.obtenerDetalleestadoCivil(respuesta.pkestadoCivil);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al registrar el Estado Civil.', 'error');
      }
    });
  }

  protected actualizarestadoCivil(): void {
    if (this.formEstadoCivil.invalid) {
      this.formEstadoCivil.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización del Estado Civil?', 'question', 'Actualizar Estado Civil'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkestadoCivil: this.pkestadoCivil,
        estadocivil:   this.formEstadoCivil.value
      };

      try {
        const respuesta: any = await firstValueFrom(
          this.estadocivil.actualizarestadoCivil(data)
        );
        await this.obtenerDetalleestadoCivil(this.pkestadoCivil!);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico( 'error', 'error');
      }
    });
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
      '¿Está seguro de cerrar sin guardar cambios?', 'question', 'Cancelar operación'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.modal.cerrarModal();
    });
  }
}