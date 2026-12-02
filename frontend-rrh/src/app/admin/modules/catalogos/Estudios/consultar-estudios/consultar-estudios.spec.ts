import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultarEstudios } from './consultar-estudios';

describe('ConsultarEstudios', () => {
  let component: ConsultarEstudios;
  let fixture: ComponentFixture<ConsultarEstudios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultarEstudios],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultarEstudios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
