import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { ParentezcoService } from '../../../../services/api/parentezco/parentezco';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';


@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-parentezco',
  styleUrl: './registrar-parentezco.css',
  templateUrl: './registrar-parentezco.html',
})
export class RegistrarParentezco implements OnInit {
  @Input() pkParentezco: number | null = null;

  protected formParentezco!: FormGroup;

  constructor(
    private modal:       ModalService,
    private ch:          ChangeDetectorRef,
    private fb:          FormBuilder,
    private messages:    MessagesService,
    private parentezcos: ParentezcoService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messages.mensajeEsperar();

    this.crearFormParentezco();
    if (this.pkParentezco != null) {
      await this.obtenerDetalleParentezco(this.pkParentezco);
    }

    this.messages.cerrarMensajes();
  }

  protected crearFormParentezco(): void {
    this.formParentezco = this.fb.group({
      relationships: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -/]+$')]],
      slug:          [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });
  }

  public async obtenerDetalleParentezco(pkParentezco: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.parentezcos.obtenerDetalleParentezco(pkParentezco)
    );
    const parentezco = respuesta.parentezco;

    if (parentezco) {
      this.formParentezco.patchValue({
        relationships: parentezco.relationships,
        slug:          parentezco.slug
      });
      this.formParentezco.markAsPristine();
    }
  }

  protected registrarParentezco(): void {
    if (this.formParentezco.invalid) {
      this.formParentezco.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro del Parentezco?',
      'question',
      'Registrar Parentezco'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      try {
        const respuesta: any = await firstValueFrom(
          this.parentezcos.registrarParentezco(this.formParentezco.value)
        );
        this.pkParentezco = respuesta.pkParentezco;
        this.ch.markForCheck();
        await this.obtenerDetalleParentezco(respuesta.pkParentezco);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al registrar el parentezco.', 'error');
      }
    });
  }

  protected actualizarParentezco(): void {
    if (this.formParentezco.invalid) {
      this.formParentezco.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización del Parentezco?',
      'question',
      'Actualizar Parentezco'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkParentezco: this.pkParentezco,
        parentezco:   this.formParentezco.value
      };

      try {
        const respuesta: any = await firstValueFrom(
          this.parentezcos.actualizarParentezco(data)
        );
        await this.obtenerDetalleParentezco(this.pkParentezco!);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al actualizar el parentezco.', 'error', 'Error interno');
      }
    });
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
      'Cancelar operación'
    ).then(res => {
      if (!res.isConfirmed) return;
      this.modal.cerrarModal();
    });
  }
}