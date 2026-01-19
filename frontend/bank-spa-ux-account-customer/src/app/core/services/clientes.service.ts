import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Cliente } from '../models/cliente.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private endpoint = '/customers';

  constructor(private api: ApiService) {}

  listar(): Observable<Cliente[]> {
    return this.api.get<Cliente[]>(this.endpoint);
  }
  crear(cliente: Partial<Cliente>): Observable<Cliente> {
    return this.api.post<Cliente>(this.endpoint, cliente);
  }
  actualizar(id: number, cliente: Partial<Cliente>): Observable<Cliente> {
    return this.api.put<Cliente>(`${this.endpoint}/${id}`, cliente);
  }
  eliminar(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}
