import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultarEstadocivil } from './consultar-estadocivil';

describe('ConsultarEstadocivil', () => {
  let component: ConsultarEstadocivil;
  let fixture: ComponentFixture<ConsultarEstadocivil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultarEstadocivil],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultarEstadocivil);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
