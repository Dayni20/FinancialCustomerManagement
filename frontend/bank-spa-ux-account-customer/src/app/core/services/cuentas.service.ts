import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Cuenta } from '../models/cuenta.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CuentasService {
  private endpoint = '/accounts';

  constructor(private api: ApiService) {}

  listar(): Observable<Cuenta[]> {
    return this.api.get<Cuenta[]>(this.endpoint);
  }
  crear(cuenta: Partial<Cuenta>): Observable<Cuenta> {
    return this.api.post<Cuenta>(this.endpoint, cuenta);
  }
  actualizar(accountId: number, cuenta: Partial<Cuenta>): Observable<Cuenta> {
    return this.api.put<Cuenta>(`${this.endpoint}/${accountId}`, cuenta);
  }
  eliminar(accountId: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${accountId}`);
  }
}
