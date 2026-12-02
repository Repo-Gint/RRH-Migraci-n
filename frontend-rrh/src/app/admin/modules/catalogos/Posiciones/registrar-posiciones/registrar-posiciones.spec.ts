import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarPosiciones } from './registrar-posiciones';

describe('RegistrarPosiciones', () => {
  let component: RegistrarPosiciones;
  let fixture: ComponentFixture<RegistrarPosiciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarPosiciones],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarPosiciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
