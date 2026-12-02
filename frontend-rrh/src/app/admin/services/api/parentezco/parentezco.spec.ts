import { TestBed } from '@angular/core/testing';
import { Parentezco } from './parentezco';

describe('Parentezco', () => {
  let service: Parentezco;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Parentezco);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
