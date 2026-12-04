import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../../../../enviroments/environments';

@Injectable({
  providedIn: 'root',
})
export class PosicionesService {
  constructor (
    private http: HttpClient
  ) {}

  public registrarPosiciones(posiciones: any): Observable<any> {
		return this.http.post<any>(`${api}/posiciones/registrarPosiciones`, posiciones);
	} 

  public obtenerListaPosiciones(paginacion: any): Observable<any> {
    return this.http.post<any>(`${api}/posiciones/obtenerListaPosiciones`, paginacion);
  }

  public obtenerDetallePosiciones(pkPosiciones: number): Observable<any> {
  	return this.http.get<any>(`${api}/posiciones/obtenerDetallePosiciones/${pkPosiciones}`);
  }

  public actualizarPosiciones(posiciones: any): Observable<any> {
  	return this.http.put<any>(`${api}/posiciones/actualizarPosiciones`, posiciones);
  }

  public cambiarStatusPosiciones(pkPosiciones: number): Observable<any> {
	return this.http.get<any>(`${api}/posiciones/cambiarStatusPosiciones/${pkPosiciones}`)
  }

}