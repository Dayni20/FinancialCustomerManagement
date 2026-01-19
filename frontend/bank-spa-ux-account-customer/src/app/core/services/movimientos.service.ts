import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Movimiento } from '../models/movimiento.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class MovimientosService {
  private endpoint = '/movements';

  constructor(private api: ApiService) {}

  listar(): Observable<Movimiento[]> {
    return this.api.get<any[]>(this.endpoint).pipe(
      map(movs => {
        console.log('Movimientos recibidos:', movs);
        const mapped = movs.map(mov => ({
          ...mov,
          accountId: mov.accountId ?? mov.account_id
        }));
        console.log('Movimientos mapeados:', mapped);
        return mapped;
      })
    );
  }
  crear(movimiento: Partial<Movimiento>): Observable<Movimiento> {
    return this.api.post<Movimiento>(this.endpoint, movimiento);
  }
  actualizar(id: number, movimiento: Partial<Movimiento>): Observable<Movimiento> {
    return this.api.put<Movimiento>(`${this.endpoint}/${id}`, movimiento);
  }
  eliminar(id: number): Observable<void> {
    return this.api.delete<void>(`${this.endpoint}/${id}`);
  }
}
