import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarComprobanteestudios } from './registrar-comprobanteestudios';

describe('RegistrarComprobanteestudios', () => {
  let component: RegistrarComprobanteestudios;
  let fixture: ComponentFixture<RegistrarComprobanteestudios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarComprobanteestudios],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarComprobanteestudios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
