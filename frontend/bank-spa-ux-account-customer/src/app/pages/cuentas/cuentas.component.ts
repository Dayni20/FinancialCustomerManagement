import { Component, OnInit } from '@angular/core';
import { CuentasService } from '../../core/services/cuentas.service';
import { Cuenta } from '../../core/models/cuenta.model';

import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component';
import { ModalCuentaComponent } from '../../shared/modal/modal-cuenta.component';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-cuentas',
  standalone: true,
  imports: [CommonModule, TableComponent, ModalCuentaComponent, RouterModule],
  templateUrl: './cuentas.component.html',
  styleUrls: ['./cuentas.component.css']
})
export class CuentasComponent implements OnInit {
  cuentas: Cuenta[] = [];
  error: string = '';
  showModal = false;
  cuentaSeleccionada: Cuenta | null = null;

  constructor(private cuentasService: CuentasService) {}

  ngOnInit() {
    this.cargarCuentas();
  }

  cargarCuentas() {
    this.cuentasService.listar().subscribe({
      next: data => this.cuentas = data.filter(c => c.status),
      error: err => this.error = err
    });
  }

  nuevo() {
    this.cuentaSeleccionada = null;
    this.showModal = true;
  }

  editar(cuenta: Cuenta) {
    this.cuentaSeleccionada = { ...cuenta };
    this.showModal = true;
  }

  eliminar(accountId: number) {
    if (confirm('¿Eliminar cuenta?')) {
      this.cuentasService.eliminar(accountId).subscribe({
        next: () => this.cargarCuentas(),
        error: err => this.error = err
      });
    }
  }

  guardar(cuenta: Cuenta) {
    if (cuenta.accountId) {
      this.cuentasService.actualizar(cuenta.accountId, cuenta).subscribe({
        next: () => { this.showModal = false; this.cargarCuentas(); },
        error: err => this.error = err
      });
    } else {
      this.cuentasService.crear(cuenta).subscribe({
        next: () => { this.showModal = false; this.cargarCuentas(); },
        error: err => this.error = err
      });
    }
  }

  cerrarModal() {
    this.showModal = false;
  }
}
