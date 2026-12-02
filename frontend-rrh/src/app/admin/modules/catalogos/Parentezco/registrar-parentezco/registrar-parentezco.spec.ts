import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrarParentezco } from './registrar-parentezco';

describe('RegistrarParentezco', () => {
  let component: RegistrarParentezco;
  let fixture: ComponentFixture<RegistrarParentezco>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarParentezco],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrarParentezco);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
