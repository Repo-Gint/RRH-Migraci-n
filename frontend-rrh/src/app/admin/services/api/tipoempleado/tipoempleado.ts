import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../../../../enviroments/environments';

@Injectable({
  providedIn: 'root',
})
export class TipoEmpleadoService {
  constructor(
    private http: HttpClient
  ) {}

  public registrartipoEmpleado(tipoempleados: any): Observable<any> {
    return this.http.post<any>(`${api}/tipoempleado/registrartipoEmpleado`, tipoempleados);
  }

  public obtenerListatipoEmpleado(paginacion: any): Observable<any> {
    return this.http.post<any>(`${api}/tipoempleado/obtenerListatipoEmpleado`, paginacion);
  }

  public obtenerDetalletipoEmpleado(pkTipoempleado: number): Observable<any> {
    return this.http.get<any>(`${api}/tipoempleado/obtenerDetalletipoEmpleado/${pkTipoempleado}`);
  }

  public actualizartipoEmpleado(tipoempleados: any): Observable<any> {
    return this.http.put<any>(`${api}/tipoempleado/actualizartipoEmpleado`, tipoempleados);
  }

  public cambiarStatusTipoEmpleado(pkTipoempleado: number): Observable<any> {
    return this.http.get<any>(`${api}/tipoempleado/cambiarStatusTipoEmpleado/${pkTipoempleado}`);
  }
}