import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { DepartamentosService } from '../../../../services/api/departamentos/departamentos';
import { RegistrarDepartamento } from '../registrar-departamento/registrar-departamento';

@Component({
  imports: [CommonModule, FormsModule],
  standalone: true,
  selector: 'app-consultar-departamentos',
  styleUrl: './consultar-departamentos.css',
  templateUrl: './consultar-departamentos.html',
})
export class ConsultarDepartamentos {
  protected datosTabla:     any = [];
  protected datosFiltrados: any = [];
  protected datosPaginados: any = [];

  protected textoBusqueda: string = '';
  protected filtroEstado:  string = 'todos';
  private intervalo:       any;

// Paginación
  public paginaActual:       number = 1;
  public elementosPorPagina: number = 5;
  public totalPaginas:       number = 1;
  public paginas:            number[] = [];

  constructor(
    private modal:         ModalService,
    private messages:      MessagesService,
    private ch:            ChangeDetectorRef,
    private departamentos: DepartamentosService
  ) {}

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();
    await this.obtenerListaDepartamentos();
    this.repetitiveInstruction();
    this.messages.cerrarMensajes();
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      const inputSearch = document.getElementById('inputBusquedaGlobal') as HTMLInputElement;
      if (inputSearch) inputSearch.focus();
    }
  }

  public repetitiveInstruction(): void {
    this.intervalo = setInterval(() => {
      this.obtenerListaDepartamentos(false);
    }, 10000);
  }

  public async obtenerListaDepartamentos(mostrarLoader: boolean = true): Promise<any> {
    return this.departamentos.obtenerListaDepartamentos().toPromise().then(
      respuesta => {
        this.datosTabla = respuesta.departamento || [];
        this.aplicarFiltros();
        this.ch.markForCheck();
      }, error => {
        if (mostrarLoader) this.messages.mensajeGenerico('Error al obtener información de las empresas', 'error');
      }
    );
  }

  public setFiltroEstado(nuevoEstado: string): void {
    this.filtroEstado = nuevoEstado;
    this.aplicarFiltros();
  }

  public aplicarFiltros(): void {
    let resultado = this.datosTabla;

    if (this.textoBusqueda.trim() !== '') {
      const query = this.textoBusqueda.toLowerCase();
      resultado = resultado.filter((item: any) =>
        item.name?.toLowerCase().includes(query) ||
        item.acronym?.toLowerCase().includes(query) ||
        item.address?.toLowerCase().includes(query) ||
        item.municipality?.toLowerCase().includes(query) ||
        item.state?.toLowerCase().includes(query) ||
        item.towns?.toLowerCase().includes(query) ||
        item.phone?.toLowerCase().includes(query)
      );
    }

    if (this.filtroEstado === 'activos') {
      resultado = resultado.filter((item: any) =>
        Number(item.active) === 1 || item.active === true || String(item.estado).toLowerCase() === 'activo'
      );
    } else if (this.filtroEstado === 'inactivos') {
      resultado = resultado.filter((item: any) =>
        Number(item.active) === 0 || item.active === false || String(item.estado).toLowerCase() === 'inactivo'
      );
    }

    this.datosFiltrados = resultado;
    this.paginaActual = 1;
    this.actualizarPaginacion();
  }

  public actualizarPaginacion(): void {
    this.totalPaginas = Math.ceil(this.datosFiltrados.length / this.elementosPorPagina) || 1;
    this.paginas = Array.from({ length: this.totalPaginas }, (_, i) => i + 1);

    const inicio = (this.paginaActual - 1) * this.elementosPorPagina;
    const fin = inicio + this.elementosPorPagina;
    this.datosPaginados = this.datosFiltrados.slice(inicio, fin);
  }

  public cambiarPagina(pagina: number): void {
    if (pagina >= 1 && pagina <= this.totalPaginas && pagina !== this.paginaActual) {
      this.messages.mensajeEsperar();
      this.paginaActual = pagina;
      this.actualizarPaginacion();

      setTimeout(() => {
        this.messages.cerrarMensajes();
        this.ch.markForCheck();
      }, 250);
    }
  }

   protected cambiarStatus(departamento: any): void {
    const estaActivo = Number(departamento.active) === 1 || departamento.active === true || String(departamento.estado).toLowerCase() === 'activo';
    const accion = estaActivo ? 'inactivar' : 'activar';
    const titulo = estaActivo ? 'Inactivar empresa' : 'Activar departamento';

    this.messages.mensajeConfirmacionCustom(`¿Está seguro de ${accion} el departamento?`, 'question', titulo)
      .then(res => {
        if (!res.isConfirmed) return;

        this.messages.mensajeEsperar();
        this.departamentos.cambiarStatusDepartamento(departamento.id_companies).subscribe(
          (respuesta) => {
            departamento.active = estaActivo ? 0 : 1;
            this.obtenerListaDepartamentos(false).then(() => {
              this.messages.mensajeGenerico(respuesta.mensaje, 'success', respuesta.title);
            });
          },
          (error) => {
            this.messages.mensajeGenerico('Error al cambiar el status del departamento', 'error');
          }
        );
      });
  }

  public abrirModalRegistrarDepartamentos(pkDepartamento: number): void {
      const data: any = { pkDepartamento: pkDepartamento };
  
      this.modal.abrirModalConComponente(RegistrarDepartamento, data, 'md-modal');
    }
  
    ngOnDestroy(): void {
      clearInterval(this.intervalo);
    }
}
