import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../../../../enviroments/environments';

@Injectable({
  providedIn: 'root',
})
export class EstadoCivilService {
  constructor (
    private http: HttpClient
  ) {}

  public registrarestadoCivil(estadocivil: any): Observable<any> {
		return this.http.post<any>(`${api}/estadocivil/registrarestadoCivil`, estadocivil);
	} 

  public obtenerListaestadoCivil(paginacion: any): Observable<any> {
    return this.http.post<any>(`${api}/estadocivil/obtenerListaestadoCivil`, paginacion);
  }

  public obtenerDetalleestadoCivil(pkestadoCivil: number): Observable<any> {
  	return this.http.get<any>(`${api}/estadocivil/obtenerDetalleestadoCivil/${pkestadoCivil}`);
  }

  public actualizarestadoCivil(estadocivil: any): Observable<any> {
  	return this.http.put<any>(`${api}/estadocivil/actualizarestadoCivil`, estadocivil);
  }

}