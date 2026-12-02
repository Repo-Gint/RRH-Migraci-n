import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../../../../services/modal/modal';
import { MessagesService } from '../../../../services/messages/messages';
import { PosicionesService } from '../../../../services/api/posiciones/posiciones';
import { RegistrarPosiciones } from '../registrar-posiciones/registrar-posiciones';

@Component({
  imports: [CommonModule, FormsModule],
  standalone: true,
  selector: 'app-consultar-posiciones',
  styleUrl: './consultar-posiciones.css',
  templateUrl: './consultar-posiciones.html',
})
export class ConsultarPosiciones {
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

  constructor (
    private modal:      ModalService,
    private ch:         ChangeDetectorRef,
    private messages:   MessagesService,
    private posiciones: PosicionesService
  ) {}

  async ngOnInit(): Promise<any> {
    this.messages.mensajeEsperar();
    await this.obtenerListaPosiciones();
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
            this.obtenerListaPosiciones(false);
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

    public async obtenerListaPosiciones(mostrarLoader: boolean = true): Promise<any> {
      return this.posiciones.obtenerListaPosiciones().toPromise().then(
        respuesta => {
          this.datosTabla = respuesta.posiciones ||[];
          this.aplicarFiltros();
          this.ch.markForCheck();
        }, error => {
          if (mostrarLoader) this.messages.mensajeGenerico('Error al obtener información de Estado Civil', 'error'); 
        }
      );
    }

    public abrirModalRegistrarPosiciones(pkPosiciones: number): void {
                    const data: any = { pkPosiciones: pkPosiciones };
                    this.modal.abrirModalConComponente(RegistrarPosiciones, data, 'md-modal');
                }
    
                ngOnDestroy(): void {
                clearInterval(this.intervalo);
            }
}
