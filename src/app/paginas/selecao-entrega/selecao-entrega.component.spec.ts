import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelecaoEntregaComponent } from './selecao-entrega.component';

describe('SelecaoEntregaComponent', () => {
  let component: SelecaoEntregaComponent;
  let fixture: ComponentFixture<SelecaoEntregaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelecaoEntregaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelecaoEntregaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
