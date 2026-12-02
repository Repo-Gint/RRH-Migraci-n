import { TestBed } from '@angular/core/testing';
import { Posiciones } from './posiciones';

describe('Posiciones', () => {
  let service: Posiciones;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Posiciones);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
