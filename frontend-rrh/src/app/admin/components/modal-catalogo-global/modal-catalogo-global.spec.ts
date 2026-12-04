import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalCatalogoGlobal } from './modal-catalogo-global';

describe('ModalCatalogoGlobal', () => {
  let component: ModalCatalogoGlobal;
  let fixture: ComponentFixture<ModalCatalogoGlobal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalCatalogoGlobal],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalCatalogoGlobal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
