import { Component } from '@angular/core';
import { ReportesService } from '../../core/services/reportes.service';
import { ReporteResponse } from '../../core/models/reporte-response.model';

import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, TableComponent, RouterModule, FormsModule],
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css']
})
export class ReportesComponent {
  reportes: any[] = [];
  error: string = '';
  params = { customerId: '', startDate: '', endDate: '' };

  constructor(private reportesService: ReportesService) {}

  buscarReporte() {
    this.reportesService.obtenerReporte(this.params).subscribe({
      next: data => {
        // data es AccountStatement, aplanar para la tabla
        this.reportes = [];
        if (data && data.accounts) {
          data.accounts.forEach((acc: any) => {
            acc.transactions.forEach((mov: any) => {
              this.reportes.push({
                fecha: mov.date,
                cliente: data.customer.name,
                numeroCuenta: acc.accountNumber,
                tipo: acc.accountType,
                saldoInicial: acc.initialAmount,
                estado: acc.status,
                movimiento: mov.transactionType + ' ' + mov.amount,
                saldoDisponible: mov.finalAmount
              });
            });
          });
        }
      },
      error: err => this.error = err
    });
  }

  descargarPDF() {
    console.log('Descargar PDF params:', this.params);
    this.reportesService.descargarPDF(this.params).subscribe({
      next: data => {
        console.log('Respuesta PDF:', data);
        if (data && data.pdfBase64) {
          const link = document.createElement('a');
          link.href = 'data:application/pdf;base64,' + data.pdfBase64;
          link.download = 'reporte.pdf';
          link.click();
        } else {
          this.error = 'No se recibió el PDF del backend.';
        }
      },
      error: err => {
        console.error('Error al descargar PDF:', err);
        this.error = 'Error de comunicación al descargar el PDF.';
      }
    });
  }
}
