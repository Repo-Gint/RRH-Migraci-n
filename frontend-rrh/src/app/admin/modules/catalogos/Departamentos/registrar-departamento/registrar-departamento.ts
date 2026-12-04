import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { DepartamentosService } from '../../../../services/api/departamentos/departamentos';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';


@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-departamento',
  styleUrl: './registrar-departamento.css',
  templateUrl: './registrar-departamento.html',
})
export class RegistrarDepartamento implements OnInit {
  @Input() pkDepartamento: any = null;
  protected formDepartamento!: FormGroup;

  constructor(
    private modal:         ModalService,
    private messages:      MessagesService,
    private ch:            ChangeDetectorRef,
    private fb:            FormBuilder,
    private departamentos: DepartamentosService
  ) {}

  async ngOnInit(): Promise<void> {
    this.crearFormDepartamento();

    // Normalizar pkDepartamento si viene dentro de un objeto de datos del modal
    if (typeof this.pkDepartamento === 'object' && this.pkDepartamento !== null) {
      this.pkDepartamento = this.pkDepartamento.pkDepartamento ?? null;
    }

    if (this.pkDepartamento != null) {
      this.messages.mensajeEsperar();
      await this.obtenerDetalleDepartamentos(this.pkDepartamento);
      this.messages.cerrarMensajes();
    }
  }

  private crearFormDepartamento(): void {
    this.formDepartamento = this.fb.group({
      departaments_en: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      departaments_es: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      acronym:         [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
    });
  }

  public async obtenerDetalleDepartamentos(pkDepartamento: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.departamentos.obtenerDetalleDepartamentos(pkDepartamento)
    );
    const departamento = respuesta?.departamento || respuesta;

    if (departamento) {
      this.formDepartamento.patchValue({
        departaments_en: departamento.departaments_en,
        departaments_es: departamento.departaments_es,
        acronym:         departamento.acronym
      });

      this.formDepartamento.markAsPristine();
      this.ch.markForCheck();
    }
  }

  protected registrarDepartamento(): void {
    if (this.formDepartamento.invalid) {
      this.formDepartamento.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro del departamento?',
      'question',
      'Registrar Departamento'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      try {
        const respuesta: any = await firstValueFrom(
          this.departamentos.registrarDepartamentos(this.formDepartamento.value)
        );
        this.pkDepartamento = respuesta.pkDepartamento;
        this.ch.markForCheck();

        await this.obtenerDetalleDepartamentos(respuesta.pkDepartamento);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Error al registrar el departamento', 'error');
      }
    });
  }

  protected actualizarDepartamento(): void {
    if (this.formDepartamento.invalid) {
      this.formDepartamento.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización del departamento?',
      'question',
      'Actualizar departamento'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkDepartamento: this.pkDepartamento,
        departamento:   this.formDepartamento.value
      };

      try {
        const respuesta: any = await firstValueFrom(
          this.departamentos.actualizarDepartamento(data)
        );
        await this.obtenerDetalleDepartamentos(this.pkDepartamento);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Error al actualizar el departamento', 'error');
      }
    });
  }

  get cambiosForm(): boolean {
    return this.formDepartamento.dirty;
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