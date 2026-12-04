import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { EmpresasService } from '../../../../services/api/empresas/empresas';
import { PaisesService } from '../../../../services/api/pais/pais';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';

@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-empresas',
  styleUrl: './registrar-empresas.css',
  templateUrl: './registrar-empresas.html',
})
export class RegistrarEmpresas implements OnInit {
  @Input() pkEmpresas: number | null = null;

  protected formEmpresas!: FormGroup;
  protected listaPaises: any[] = [];

  constructor(
    private modal:    ModalService,
    private messages: MessagesService,
    private fb:       FormBuilder,
    private ch:       ChangeDetectorRef,
    private paises:   PaisesService,
    private empresas: EmpresasService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messages.mensajeEsperar();

    this.crearFormEmpresas();
    await this.obtenerListaPaises();

    if (this.pkEmpresas != null) {
      await this.obtenerDetalleEmpresas(this.pkEmpresas);
    }

    this.messages.cerrarMensajes();
  }

  protected crearFormEmpresas(): void {
    this.formEmpresas = this.fb.group({
      id_country:   ['', Validators.required],
      acronym:      [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      name:         [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      address:      [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .,-]+$')]],
      phone:        [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
      state:        [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      municipality: [null, [Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
      towns:        [null, [Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });
  }

  public async obtenerListaPaises(): Promise<void> {
    const respuesta: any = await firstValueFrom(this.paises.obtenerListaPaisesActivos());
    this.listaPaises = respuesta.paises || [];
    this.ch.markForCheck();
  }

  public async obtenerDetalleEmpresas(pkEmpresas: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.empresas.obtenerDetalleEmpresas(pkEmpresas)
    );
    const empresa = Array.isArray(respuesta?.empresas) ? respuesta.empresas[0] : respuesta?.empresas;
    if (!empresa) return;

    this.formEmpresas.patchValue({
      id_country:   empresa.id_country,
      acronym:      empresa.acronym,
      name:         empresa.name,
      address:      empresa.address,
      phone:        empresa.phone,
      state:        empresa.state,
      municipality: empresa.municipality,
      towns:        empresa.towns
    });
    this.formEmpresas.markAsPristine();
  }

  protected registrarEmpresas(): void {
    if (this.formEmpresas.invalid) {
      this.formEmpresas.markAllAsTouched();
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro de la empresa?',
      'question',
      'Registrar Empresa'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      try {
        const respuesta: any = await firstValueFrom(
          this.empresas.registrarEmpresas(this.formEmpresas.value)
        );
        this.pkEmpresas = respuesta.pkEmpresas;
        this.ch.markForCheck();
        await this.obtenerDetalleEmpresas(respuesta.pkEmpresas);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al registrar la empresa.', 'error', 'Error interno');
      }
    });
  }

  protected actualizarEmpresas(): void {
    if (this.formEmpresas.invalid) {
      this.formEmpresas.markAllAsTouched();
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con la actualización de la empresa?', 'question', 'Actualizar Empresa'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const data = {
        pkEmpresas: this.pkEmpresas,
        empresas:   this.formEmpresas.value
      };

      try {
        const respuesta: any = await firstValueFrom(
          this.empresas.actualizarEmpresas(data)
        );
        await this.obtenerDetalleEmpresas(this.pkEmpresas!);
        this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al actualizar la empresa.', 'error', 'Error interno');
      }
    });
  }

  get cambiosForm(): boolean {
    return this.formEmpresas.dirty;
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