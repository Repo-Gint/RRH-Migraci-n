import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../../../../enviroments/environments';

@Injectable({
  providedIn: 'root',
})
export class ComprobanteEstudiosService {
  constructor(
    private http: HttpClient
  ) {}

  public registrarcomprobanteEstudios(comprobanteestudios: any): Observable<any> {
    return this.http.post<any>(`${api}/comprobantesestudios/registrarcomprobanteEstudios`, comprobanteestudios);
  }

  public obtenerListacomprobanteEstudios(paginacion: any): Observable<any> {
    return this.http.post<any>(`${api}/comprobantesestudios/obtenerListacomprobanteEstudios`, paginacion);
  }

  public obtenerDetallecomprobanteEstudios(pkcomprobanteEstudios: number): Observable<any> {
    return this.http.get<any>(`${api}/comprobantesestudios/obtenerDetallecomprobanteEstudios/${pkcomprobanteEstudios}`);
  }

  public actualizarcomprobanteEstudios(comprobanteestudios: any): Observable<any> {
    return this.http.put<any>(`${api}/comprobantesestudios/actualizarcomprobanteEstudios`, comprobanteestudios);
  }
}