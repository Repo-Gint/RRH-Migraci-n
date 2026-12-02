import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { TipoEmpleadoService } from '../../../../services/api/tipoempleado/tipoempleado';
import { RegistrarTipoempleado } from '../registrar-tipoempleado/registrar-tipoempleado';

@Component({
  imports: [CommonModule, FormsModule],
  standalone: true,
  selector: 'app-consultar-tipoempleado',
  styleUrl: './consultar-tipoempleado.css',
  templateUrl: './consultar-tipoempleado.html',
})
export class ConsultarTipoempleado {
  protected datosTabla: any =[];
  protected datosFiltrados: any = [];
  protected datosPaginados: any = [];

  protected textoBusqueda: string = '';
  protected filtroEstado: string = 'todos';
  private intervalo: any;

  public paginaActual: number = 1;
  public elementosPorPagina: number = 5;
  public totalPaginas: number = 1;
  public paginas: number[] = [];

  constructor(
    private modal:         ModalService,
    private ch:            ChangeDetectorRef,
    private messages:      MessagesService,
    private tipoempleados: TipoEmpleadoService
  ) {}

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();
    await this.obtenerListatipoEmpleado();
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
            this.obtenerListatipoEmpleado(false);
        }, 1000);
    }

    public aplicarFiltros(): void {
        let resultado = this.datosTabla;

        if (this.textoBusqueda.trim() !== '') {
            const query = this.textoBusqueda.toLowerCase();
            resultado = resultado.filter((item: any) =>
                item.country?.toLowerCase().includes(query) ||
                item.flag?.toLowerCase().includes(query) ||
                item.slug?.toLowerCase().includes(query)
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

    public async obtenerListatipoEmpleado(mostrarLoader: boolean = true): Promise <any> {
      return this.tipoempleados.obtenerListatipoEmpleado().toPromise().then(
        respuesta => {
          this.datosTabla = respuesta.tipoempleado ||[];
          this.aplicarFiltros();
          this.ch.markForCheck();
        }, error => {
          if (mostrarLoader) this.messages.mensajeGenerico('Error al obtener información de Tipo empleado', 'error'); 
        }
      );
    }

    public abrirModalRegistrarTipoempleado(pkTipoempleado: number): void {
                    const data: any = { pkTipoempleado: pkTipoempleado };
                    this.modal.abrirModalConComponente(RegistrarTipoempleado, data, 'md-modal');
                }
    
                ngOnDestroy(): void {
                clearInterval(this.intervalo);
            }
}
