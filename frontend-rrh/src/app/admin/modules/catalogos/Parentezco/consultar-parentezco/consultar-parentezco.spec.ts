import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultarParentezco } from './consultar-parentezco';

describe('ConsultarParentezco', () => {
  let component: ConsultarParentezco;
  let fixture: ComponentFixture<ConsultarParentezco>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultarParentezco],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultarParentezco);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
