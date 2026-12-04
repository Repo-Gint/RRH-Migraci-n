import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../../../../enviroments/environments';

@Injectable({
  providedIn: 'root',
})
export class EstudiosService {
  constructor (
    private http: HttpClient
  ) {}

  public registrarEstudios(estudios: any): Observable<any> {
		return this.http.post<any>(`${api}/estudios/registrarEstudios`, estudios);
	} 

  public obtenerListaEstudios(paginacion: any): Observable<any> {
    return this.http.post<any>(`${api}/estudios/obtenerListaEstudios`, paginacion);
  }

  public obtenerDetalleEstudios(pkEstudios: number): Observable<any> {
  	return this.http.get<any>(`${api}/estudios/obtenerDetalleEstudios/${pkEstudios}`);
  }

  public actualizarEstudios(estudios: any): Observable<any> {
  	return this.http.put<any>(`${api}/estudios/actualizarEstudios`, estudios);
  }

}