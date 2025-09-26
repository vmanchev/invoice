import { TestBed } from '@angular/core/testing';

import { HaveSettingsGuard } from './have-settings.guard';

describe('HaveSettingsGuard', () => {
  let guard: HaveSettingsGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(HaveSettingsGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
