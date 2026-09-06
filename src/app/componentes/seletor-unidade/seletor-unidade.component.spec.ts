import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeletorUnidadeComponent } from './seletor-unidade.component';

describe('SeletorUnidadeComponent', () => {
  let component: SeletorUnidadeComponent;
  let fixture: ComponentFixture<SeletorUnidadeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeletorUnidadeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeletorUnidadeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
