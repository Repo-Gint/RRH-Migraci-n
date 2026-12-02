import { TestBed } from '@angular/core/testing';
import { Tipoempleado } from './tipoempleado';

describe('Tipoempleado', () => {
  let service: Tipoempleado;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Tipoempleado);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
