import { TestBed } from '@angular/core/testing';

import { FlujoState } from './flujo-state';

describe('FlujoState', () => {
  let service: FlujoState;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlujoState);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
