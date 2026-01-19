import { Component, OnInit } from '@angular/core';
import { MovimientosService } from '../../core/services/movimientos.service';
import { Movimiento } from '../../core/models/movimiento.model';

import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component';
import { RouterModule } from '@angular/router';
import { ModalMovimientoComponent } from '../../shared/modal/modal-movimiento.component';
@Component({
  selector: 'app-movimientos',
  standalone: true,
  imports: [CommonModule, TableComponent, ModalMovimientoComponent, RouterModule],
  templateUrl: './movimientos.component.html',
  styleUrls: ['./movimientos.component.css']
})
export class MovimientosComponent implements OnInit {
  movimientos: Movimiento[] = [];
  error: string = '';
  showModal = false;
  movimientoSeleccionado: Movimiento | null = null;

  constructor(private movimientosService: MovimientosService) {}

  ngOnInit() {
    this.cargarMovimientos();
  }

  cargarMovimientos() {
    this.movimientosService.listar().subscribe({
      next: data => this.movimientos = data,
      error: err => this.error = err
    });
  }

  nuevo() {
    this.movimientoSeleccionado = null;
    this.showModal = true;
  }

  editar(movimiento: Movimiento) {
    this.movimientoSeleccionado = { ...movimiento };
    this.showModal = true;
  }

  eliminar(movementId: number) {
    if (confirm('¿Eliminar movimiento?')) {
      this.movimientosService.eliminar(movementId).subscribe({
        next: () => this.cargarMovimientos(),
        error: err => this.error = err
      });
    }
  }

  guardar(movimiento: Movimiento) {
    if (movimiento.movementId) {
      this.movimientosService.actualizar(movimiento.movementId, movimiento).subscribe({
        next: () => { this.showModal = false; this.cargarMovimientos(); },
        error: err => this.error = err
      });
    } else {
      this.movimientosService.crear(movimiento).subscribe({
        next: () => { this.showModal = false; this.cargarMovimientos(); },
        error: err => this.error = err
      });
    }
  }

  cerrarModal() {
    this.showModal = false;
  }
}
