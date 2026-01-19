import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { Cuenta } from '../../core/models/cuenta.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-cuenta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-cuenta.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalCuentaComponent implements OnChanges {
  @Input() cuenta: Cuenta | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Cuenta>();

  model: Cuenta = {
    accountId: 0,
    accountNumber: '',
    accountType: 'SAVINGS',
    initialAmount: 0,
    status: true,
    customerId: 0
  };
  error = '';

  ngOnChanges() {
    this.model = this.cuenta ? { ...this.cuenta } : {
      accountId: 0,
      accountNumber: '',
      accountType: 'SAVINGS',
      initialAmount: 0,
      status: true,
      customerId: 0
    };
  }

  guardar() {
    // Solo validar accountNumber si es edición
    if ((!this.model.accountId && !this.model.accountType) || (this.model.accountId && (!this.model.accountNumber || !this.model.accountType))) {
      this.error = this.model.accountId
        ? 'Número y tipo de cuenta son obligatorios'
        : 'El tipo de cuenta es obligatorio';
      return;
    }
    this.error = '';
    // Al crear, no enviar accountNumber
    const modelToSend = { ...this.model };
    if (!this.model.accountId && 'accountNumber' in modelToSend) {
      delete modelToSend.accountNumber;
    }
    this.save.emit(modelToSend);
  }
}
