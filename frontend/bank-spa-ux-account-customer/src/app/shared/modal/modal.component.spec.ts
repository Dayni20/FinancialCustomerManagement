import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalComponent } from './modal.component';
import { FormsModule } from '@angular/forms';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalComponent, FormsModule]
    }).compileComponents();
    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe mostrar error si falta nombre', () => {
    component.model.name = '';
    component.model.identification = '123';
    component.guardar();
    expect(component.error).toBe('Nombre e identificación son obligatorios');
  });

  it('debe emitir save si datos válidos', () => {
    component.model.name = 'Juan';
    component.model.identification = '123';
    jest.spyOn(component.save, 'emit');
    component.guardar();
    expect(component.save.emit).toHaveBeenCalled();
  });
});
