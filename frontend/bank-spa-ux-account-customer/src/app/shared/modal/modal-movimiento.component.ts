import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { Movimiento } from '../../core/models/movimiento.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-modal-movimiento',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-movimiento.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalMovimientoComponent implements OnChanges {
  @Input() movimiento: Movimiento | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Movimiento>();

  model: Movimiento = {
    movementId: 0,
    accountNumber: '',
    date: '',
    transactionType: 'CREDIT',
    amount: 0,
    finalAmount: 0
  };
  error = '';

  ngOnChanges() {
    this.model = this.movimiento ? { ...this.movimiento } : {
      movementId: 0,
      accountNumber: '',
      date: '',
      transactionType: 'CREDIT',
      amount: 0,
      finalAmount: 0
    };
  }

  guardar() {
    if (!this.model.accountNumber || !this.model.transactionType) {
      this.error = 'Número de cuenta y tipo de movimiento son obligatorios';
      return;
    }
    this.error = '';
    this.save.emit(this.model);
  }
}
