import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarEstadocivil } from './registrar-estadocivil';

describe('RegistrarEstadocivil', () => {
  let component: RegistrarEstadocivil;
  let fixture: ComponentFixture<RegistrarEstadocivil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarEstadocivil],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarEstadocivil);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
