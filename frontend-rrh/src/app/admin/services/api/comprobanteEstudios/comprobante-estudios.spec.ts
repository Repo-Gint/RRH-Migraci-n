import { TestBed } from '@angular/core/testing';
import { ComprobanteEstudios } from './comprobante-estudios';

describe('ComprobanteEstudios', () => {
  let service: ComprobanteEstudios;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComprobanteEstudios);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
