import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarTipoempleado } from './registrar-tipoempleado';

describe('RegistrarTipoempleado', () => {
  let component: RegistrarTipoempleado;
  let fixture: ComponentFixture<RegistrarTipoempleado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarTipoempleado],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarTipoempleado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
