import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableComponent } from './table.component';
import { Component } from '@angular/core';

@Component({
  template: `<app-table [columns]="['col1','col2']" [data]="[{col1:'a',col2:'b'}]"></app-table>`
})
class TestHostComponent {}

describe('TableComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableComponent, TestHostComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
  });

  it('debe renderizar columnas y datos', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('th').length).toBe(2);
    expect(compiled.querySelectorAll('td').length).toBe(2);
  });
});
