import { TestBed } from '@angular/core/testing';

import { Carro, CarroService } from './carro.service';

describe('Carro', () => {
  let service: CarroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
