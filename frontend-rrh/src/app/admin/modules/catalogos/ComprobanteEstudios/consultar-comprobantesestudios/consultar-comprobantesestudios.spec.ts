import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultarComprobantesestudios } from './consultar-comprobantesestudios';

describe('ConsultarComprobantesestudios', () => {
  let component: ConsultarComprobantesestudios;
  let fixture: ComponentFixture<ConsultarComprobantesestudios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultarComprobantesestudios],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultarComprobantesestudios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
