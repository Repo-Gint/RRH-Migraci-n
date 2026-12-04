import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-modal-catalogo-global',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-catalogo-global.html',
  styleUrl: './modal-catalogo-global.css'
})
export class ModalCatalogoGlobal {
  @Input() tituloCatalogo: string = '';
  @Input() icono:          string = 'bi-folder-plus';
  @Input() esEdicion:      boolean = false;
  @Input() formGroup!:     FormGroup;

  @Output() registrar  = new EventEmitter<void>();
  @Output() actualizar = new EventEmitter<void>();
  @Output() cerrar     = new EventEmitter<void>();

  public campoEsInvalido(nombreCampo: string): boolean {
    const campo = this.formGroup?.get(nombreCampo);
    return !!(campo && campo.invalid && (campo.touched || campo.dirty));
  }

  public campoEsValido(nombreCampo: string): boolean {
    const campo = this.formGroup?.get(nombreCampo);
    return !!(campo && campo.valid && (campo.touched || campo.dirty));
  }

  public obtenerMensajeError(nombreCampo: string): string {
    const campo = this.formGroup?.get(nombreCampo);
    if (!campo || !campo.errors) return '';

    if (campo.errors['required'])  return 'Este campo es obligatorio.';
    if (campo.errors['pattern'])   return 'Contiene caracteres no permitidos.';
    if (campo.errors['minlength']) return `Mínimo ${campo.errors['minlength'].requiredLength} caracteres.`;
    if (campo.errors['maxlength']) return `Máximo ${campo.errors['maxlength'].requiredLength} caracteres.`;
    if (campo.errors['email'])     return 'El formato del correo electrónico no es válido.';
    return 'Campo inválido.';
  }
}