import { jest } from '@jest/globals';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CuentasComponent } from './cuentas.component';
import { CuentasService } from '../../core/services/cuentas.service';
import { of } from 'rxjs';
import 'jest-preset-angular/setup-jest';

class MockCuentasService {
  listar = jest.fn().mockReturnValue(of([]));
  crear = jest.fn().mockReturnValue(of({}));
}

describe('CuentasComponent (Jest)', () => {
  let component: CuentasComponent;
  let fixture: ComponentFixture<CuentasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuentasComponent],
      providers: [
        { provide: CuentasService, useClass: MockCuentasService }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(CuentasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });


  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });


  it('debe llamar al método crear del servicio al guardar una nueva cuenta', () => {
    const cuentaNueva = {
      accountId: 0,
      accountNumber: '',
      accountType: 'SAVINGS' as 'SAVINGS',
      initialAmount: 100,
      status: true,
      customerId: 1
    };
    const service = TestBed.inject(CuentasService) as any;
    component.guardar(cuentaNueva);
    expect(service.crear).toHaveBeenCalledWith(cuentaNueva);
  });
});
