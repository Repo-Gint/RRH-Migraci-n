import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../../../../enviroments/environments';

@Injectable({
  providedIn: 'root',
})
export class ParentezcoService {
  constructor (
    private http: HttpClient
  ) {}

  public registrarParentezco(parentezcos: any): Observable<any> {
		return this.http.post<any>(`${api}/parentezco/registrarParentezco`, parentezcos);
	} 

  public obtenerListaParentezco(paginacion: any): Observable<any> {
  	return this.http.post<any>(`${api}/parentezco/obtenerListaParentezco`, paginacion);
  }

  public obtenerDetalleParentezco(pkParentezco: number): Observable<any> {
  	return this.http.get<any>(`${api}/parentezco/obtenerDetalleParentezco/${pkParentezco}`);
  }

  public actualizarParentezco(parentezcos: any): Observable<any> {
  	return this.http.put<any>(`${api}/parentezco/actualizarParentezco`, parentezcos);
  }

  public cambiarStatusParentezco(pkParentezco: number): Observable<any> {
	return this.http.get<any>(`${api}/parentezco/cambiarStatusParentezco/${pkParentezco}`)
  }

}