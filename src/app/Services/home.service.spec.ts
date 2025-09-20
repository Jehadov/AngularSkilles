import { TestBed } from '@angular/core/testing';

import { Homeservice } from './home.service';

describe('Home', () => {
  let service: Homeservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Homeservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
