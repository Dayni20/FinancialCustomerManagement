import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { Cliente } from '../../core/models/cliente.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent implements OnChanges {
  @Input() cliente: Cliente | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Cliente>();

  model: Cliente = {
    customerId: 0, personId: 0, name: '', gender: '', age: 0, identification: '', address: '', phone: '', password: '', status: true
  };
  error = '';

  ngOnChanges() {
    this.model = this.cliente ? { ...this.cliente } : {
      customerId: 0, personId: 0, name: '', gender: '', age: 0, identification: '', address: '', phone: '', password: '', status: true
    };
  }

  guardar() {
    if (!this.model.name || !this.model.identification) {
      this.error = 'Nombre e identificación son obligatorios';
      return;
    }
    this.error = '';
    this.save.emit(this.model);
  }
}
