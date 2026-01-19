import { ClientesComponent } from './clientes.component';
import { ClientesService } from '../../core/services/clientes.service';
import { of } from 'rxjs';
import { jest } from '@jest/globals';

describe('ClientesComponent', () => {
  let component: ClientesComponent;
  let service: any;

  beforeEach(() => {
    service = {
      crear: jest.fn()
    };
    component = new ClientesComponent(service);
  });

  it('debe crear cliente y recargar lista', () => {
    const cliente = { nombre: 'Nuevo', status: true };
    service.crear.mockReturnValue(of({ ...cliente, customerId: 2 }));
    const cargarSpy = jest.spyOn(component, 'cargarClientes');
    component.guardar(cliente as any);
    expect(service.crear).toHaveBeenCalledWith(cliente);
    expect(cargarSpy).toHaveBeenCalled();
  });

  it('no debe crear cliente si no hay datos', () => {
    const cargarSpy = jest.spyOn(component, 'cargarClientes');
    component.guardar(undefined as any);
    expect(service.crear).not.toHaveBeenCalled();
    expect(cargarSpy).not.toHaveBeenCalled();
  });
});
