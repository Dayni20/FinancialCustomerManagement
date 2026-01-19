import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { ReporteResponse } from '../models/reporte-response.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReportesService {
  private endpoint = '/reports';

  constructor(private api: ApiService) {}

  obtenerReporte(params: any): Observable<any> {
    // params: { customerId, startDate, endDate }
    const query = `?customerId=${params.customerId}&startDate=${params.startDate}&endDate=${params.endDate}`;
    return this.api.get<any>(`${this.endpoint}${query}`);
  }
  descargarPDF(params: any): Observable<any> {
    const query = `?customerId=${params.customerId}&startDate=${params.startDate}&endDate=${params.endDate}`;
    return this.api.get<any>(`${this.endpoint}/pdf${query}`);
  }
}
