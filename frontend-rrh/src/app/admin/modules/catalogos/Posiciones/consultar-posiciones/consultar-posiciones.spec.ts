import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultarPosiciones } from './consultar-posiciones';

describe('ConsultarPosiciones', () => {
  let component: ConsultarPosiciones;
  let fixture: ComponentFixture<ConsultarPosiciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultarPosiciones],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultarPosiciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
