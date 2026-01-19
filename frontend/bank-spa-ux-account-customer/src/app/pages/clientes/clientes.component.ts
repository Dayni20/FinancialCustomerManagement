import { Component, OnInit } from '@angular/core';
import { ClientesService } from '../../core/services/clientes.service';
import { Cliente } from '../../core/models/cliente.model';

import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component';
import { ModalComponent } from '../../shared/modal/modal.component';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, TableComponent, ModalComponent, RouterModule],
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  error: string = '';
  showModal = false;
  clienteSeleccionado: Cliente | null = null;

  constructor(private clientesService: ClientesService) {}

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.clientesService.listar().subscribe({
      next: data => this.clientes = data.filter(c => c.status),
      error: err => this.error = err
    });
  }

  nuevo() {
    this.clienteSeleccionado = null;
    this.showModal = true;
  }

  editar(cliente: Cliente) {
    this.clienteSeleccionado = { ...cliente };
    this.showModal = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar cliente?')) {
      this.clientesService.eliminar(id).subscribe({
        next: () => this.cargarClientes(),
        error: err => this.error = err
      });
    }
  }

  guardar(cliente: Cliente) {
    if (cliente.customerId) {
      this.clientesService.actualizar(cliente.customerId, cliente).subscribe({
        next: () => { this.showModal = false; this.cargarClientes(); },
        error: err => this.error = err
      });
    } else {
      this.clientesService.crear(cliente).subscribe({
        next: () => { this.showModal = false; this.cargarClientes(); },
        error: err => this.error = err
      });
    }
  }
  cerrarModal() {
    this.showModal = false;
  }
}
