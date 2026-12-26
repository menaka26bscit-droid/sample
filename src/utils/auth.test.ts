import { describe, expect, it } from 'vitest';
import {
  INITIAL_LOGIN_GUARD,
  isLockedOut,
  LOCKOUT_DURATION_MS,
  MAX_FAILED_ATTEMPTS,
  recordFailedAttempt,
} from './auth';

describe('authentication lockout', () => {
  it('locks out after maximum consecutive failed login attempts', () => {
    let guard = INITIAL_LOGIN_GUARD;
    const baseTime = 1_700_000_000_000;

    for (let i = 0; i < MAX_FAILED_ATTEMPTS - 1; i += 1) {
      guard = recordFailedAttempt(guard, baseTime);
      expect(isLockedOut(guard, baseTime)).toBe(false);
    }

    guard = recordFailedAttempt(guard, baseTime);
    expect(isLockedOut(guard, baseTime + 1000)).toBe(true);
    expect(isLockedOut(guard, baseTime + LOCKOUT_DURATION_MS + 1)).toBe(false);
  });

});
