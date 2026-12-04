import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { PaisesService } from '../../../../services/api/pais/pais';
import { ModalCatalogoGlobal } from '../../../../components/modal-catalogo-global/modal-catalogo-global';


@Component({
  imports: [CommonModule, ReactiveFormsModule, ModalCatalogoGlobal],
  standalone: true,
  selector: 'app-registrar-pais',
  styleUrl: './registrar-pais.css',
  templateUrl: './registrar-pais.html',
})
export class RegistrarPais implements OnInit {
  @Input() pkPaises: number | null = null;

  protected formPais!: FormGroup;
  protected selectedFile: File | null = null;
  protected flagPreview: string | null = null;
  protected currentFlagUrl: string | null = null;
  protected verImagenGrande: boolean = false;

  constructor(
    private modal:    ModalService,
    private ch:       ChangeDetectorRef,
    private fb:       FormBuilder,
    private messages: MessagesService,
    private paises:   PaisesService
  ) {}

  async ngOnInit(): Promise<void> {
    this.messages.mensajeEsperar();
    this.crearFormPais();
    if (this.pkPaises != null) {
      await this.obtenerDetallePaises(this.pkPaises);
    }
    this.messages.cerrarMensajes();
  }

  protected crearFormPais(): void {
    this.formPais = this.fb.group({
      country: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
      flag:    [null],
      slug:    [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 -]+$')]],
    });

    if (this.pkPaises == null) {
      this.formPais.get('flag')?.setValidators([Validators.required]);
      this.formPais.get('flag')?.updateValueAndValidity();
    }
  }

  protected onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.selectedFile = file;
    this.formPais.get('flag')?.setValue(file.name);
    this.formPais.get('flag')?.markAsTouched();
    this.formPais.get('flag')?.markAsDirty();

    const reader = new FileReader();
    reader.onload = () => {
      this.flagPreview = reader.result as string;
      this.ch.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  protected eliminarBandera(fileInput?: HTMLInputElement): void {
    this.selectedFile = null;
    this.flagPreview = null;
    this.currentFlagUrl = null;
    this.verImagenGrande = false;
    if (fileInput) fileInput.value = '';

    this.formPais.get('flag')?.setValue(null);
    this.formPais.get('flag')?.markAsTouched();
    this.formPais.get('flag')?.markAsDirty();
  }

  public async obtenerDetallePaises(pkPaises: number): Promise<void> {
    const respuesta: any = await firstValueFrom(
      this.paises.obtenerDetallePaises(pkPaises)
    );
    const pais = respuesta?.paises || respuesta;
    if (!pais) return;

    this.formPais.patchValue({
      country: pais.country,
      slug:    pais.slug,
      flag:    pais.flag || null
    });

    if (pais.flag) {
      this.currentFlagUrl = pais.flag;
    }

    this.formPais.get('flag')?.clearValidators();
    this.formPais.get('flag')?.updateValueAndValidity();

    this.selectedFile = null;
    this.flagPreview = null;
    this.formPais.markAsPristine();
    this.ch.detectChanges();
  }

  protected registrarPais(): void {
    if (this.formPais.invalid) {
      this.formPais.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con el registro del país?',
      'question',
      'Registrar País'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const formData = new FormData();
      formData.append('country', this.formPais.get('country')?.value);
      formData.append('slug', this.formPais.get('slug')?.value);
      if (this.selectedFile) {
        formData.append('flag', this.selectedFile);
      }

      try {
        const respuesta: any = await firstValueFrom(this.paises.registrarPaises(formData));
        this.pkPaises = respuesta.pkPaises || respuesta.id;
        this.ch.markForCheck();

        await this.obtenerDetallePaises(this.pkPaises!);
        this.messages.mensajeGenerico(
          respuesta.mensaje || 'País registrado correctamente',
          'success',
          respuesta.title || 'Registro exitoso'
        );
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al registrar el país.', 'error', 'Error interno');
      }
    });
  }

  protected actualizarPais(): void {
    if (this.formPais.invalid) {
      this.formPais.markAllAsTouched();
      this.messages.mensajeGenerico(
        'Aún hay campos vacíos o que no cumplen con la estructura correcta.',
        'info',
        'Campos requeridos'
      );
      return;
    }

    this.messages.mensajeConfirmacionCustom(
      '¿Está seguro de continuar con la actualización del país?',
      'question',
      'Actualizar País'
    ).then(async res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const formData = new FormData();
      formData.append('id', String(this.pkPaises));
      formData.append('country', this.formPais.get('country')?.value);
      formData.append('slug', this.formPais.get('slug')?.value);
      if (this.selectedFile) {
        formData.append('flag', this.selectedFile);
      }

      try {
        const respuesta: any = await firstValueFrom(this.paises.actualizarPaises(formData));
        await this.obtenerDetallePaises(this.pkPaises!);
        this.messages.mensajeGenerico(
          respuesta.mensaje || 'País actualizado correctamente',
          'success',
          respuesta.title || 'Actualización exitosa'
        );
      } catch (error) {
        this.messages.mensajeGenerico('Ocurrió un error al actualizar el país.', 'error', 'Error interno');
      }
    });
  }

  get cambiosForm(): boolean {
    return this.formPais.dirty || this.selectedFile !== null;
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