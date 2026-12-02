import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { DepartamentosService } from '../../../../services/api/departamentos/departamentos';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  selector: 'app-registrar-departamento',
  styleUrl: './registrar-departamento.css',
  templateUrl: './registrar-departamento.html',
})
export class RegistrarDepartamento {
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
      this.pkDepartamento = this.pkDepartamento.pkDepartamento || null;
    }

    if (this.pkDepartamento) {
      this.messages.mensajeEsperar();
      await this.obtenerDetalleDepartamentos(this.pkDepartamento);
      this.messages.cerrarMensajes();
    }
  }

  protected campoEsInvalido(nombreCampo: string): boolean {
    const campo = this.formDepartamento.get(nombreCampo);
    return !!(campo && campo.invalid && (campo.touched || campo.dirty));
  }

  protected campoEsValido(nombreCampo: string): boolean {
    const campo = this.formDepartamento.get(nombreCampo);
    return !!(campo && campo.valid && (campo.touched || campo.dirty));
  }

  protected obtenerMensajeError(nombreCampo: string): string {
    const campo = this.formDepartamento.get(nombreCampo);
    if (!campo || !campo.errors) return '';

    if (campo.errors['required']) return 'Este campo es obligatorio.';
    if (campo.errors['pattern']) return 'Contiene caracteres no permitidos.';
    return 'Campo inválido.';
  }

  private crearFormDepartamento(): void {
    this.formDepartamento = this.fb.group({
      departaments_en: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      departaments_es: [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]],
      acronym:         [null, [Validators.required, Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9 .-]+$')]], 
    });
  }

  public async obtenerDetalleDepartamentos(pkDepartamento: number): Promise<any> {
    return this.departamentos.obtenerDetalleDepartamentos(pkDepartamento).toPromise().then(
      respuesta => {
        // Soporta respuesta envuelta en respuesta.departamento o directa
        const departamento = respuesta.departamento || respuesta;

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
    );
  }

  protected registrarDepartamento(): void {
    if (this.formDepartamento.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Campos requeridos');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con el registro del departamento?', 'question', 'Registrar Departamento').then(res => {
      if (!res.isConfirmed) return;
      this.messages.mensajeEsperar();

      const departamento: any = this.formDepartamento.value;

      this.departamentos.registrarDepartamentos(departamento).toPromise().then(
        respuesta => {
          this.pkDepartamento = respuesta.pkDepartamento;
          this.obtenerDetalleDepartamentos(respuesta.pkDepartamento).then(() => {
            this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
          });
        },
        error => {
          this.messages.mensajeGenerico('Error al registrar el departamento', 'error');
        }
      );
    });
  }

  protected actualizarDepartamento(): void {
    if (this.formDepartamento.invalid) {
      this.messages.mensajeGenerico('Aún hay campos vacíos o que no cumplen con la estructura correcta.', 'info', 'Los campos requeridos están marcados con un *');
      return;
    }

    this.messages.mensajeConfirmacionCustom('¿Está seguro de continuar con la actualización del departamento?', 'question', 'Actualizar departamento').then(
      res => {
        if (!res.isConfirmed) return;
        this.messages.mensajeEsperar();

        const data: any = {
          pkDepartamento: this.pkDepartamento,
          departamento: this.formDepartamento.value
        };

        this.departamentos.actualizarDepartamento(data).toPromise().then(
          respuesta => {
            this.obtenerDetalleDepartamentos(this.pkDepartamento).then(() => {
              this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
            });
          },
          error => {
            this.messages.mensajeGenerico('Error al actualizar el departamento', 'error');
          }
        );
      }
    );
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
      'Cancelar registro'
    ).then(
      res => {
        if (!res.isConfirmed) return;
        this.modal.cerrarModal();
      }
    );
  }
}