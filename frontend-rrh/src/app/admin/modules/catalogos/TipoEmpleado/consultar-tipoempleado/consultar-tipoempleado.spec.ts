import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultarTipoempleado } from './consultar-tipoempleado';

describe('ConsultarTipoempleado', () => {
  let component: ConsultarTipoempleado;
  let fixture: ComponentFixture<ConsultarTipoempleado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultarTipoempleado],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultarTipoempleado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
