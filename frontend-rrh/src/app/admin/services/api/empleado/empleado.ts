import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../../../../enviroments/environments';

@Injectable({
  providedIn: 'root',
})
export class EmpleadoService {
  constructor (
    private http: HttpClient
  ) {}

  public registrarEmpleado(empleados: any): Observable<any> {
		return this.http.post<any>(`${api}/empleados/registrarEmpleado`, empleados);
	} 

  public obtenerListaEmpleados(paginacion: any): Observable<any> {
    return this.http.post<any>(`${api}/empleados/obtenerListaEmpleados`, paginacion);
  }

  public obtenerDetalleEmpleado(pkEmpleado: number): Observable<any> {
  	return this.http.get<any>(`${api}/empleados/obtenerDetalleEmpleado/${pkEmpleado}`);
  }

  public actualizarEmpleado(empleados: any): Observable<any> {
  	return this.http.put<any>(`${api}/empleados/actualizarEmpleado`, empleados);
  }

}