import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarEstudios } from './registrar-estudios';

describe('RegistrarEstudios', () => {
  let component: RegistrarEstudios;
  let fixture: ComponentFixture<RegistrarEstudios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarEstudios],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarEstudios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
