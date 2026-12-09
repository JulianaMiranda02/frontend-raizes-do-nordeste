import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmarPedidoDialogComponent } from './confirmar-pedido-dialog.component';

describe('ConfirmarPedidoDialogComponent', () => {
  let component: ConfirmarPedidoDialogComponent;
  let fixture: ComponentFixture<ConfirmarPedidoDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfirmarPedidoDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmarPedidoDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
