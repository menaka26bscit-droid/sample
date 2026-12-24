import { describe, expect, it } from 'vitest';
import {
  createAuthSession,
  INITIAL_LOGIN_GUARD,
  isLockedOut,
  isSessionValid,
  LOCKOUT_DURATION_MS,
  MAX_FAILED_ATTEMPTS,
  recordFailedAttempt,
  timingSafeEqual,
  verifyPassword,
  hashPassword,
} from './auth';

describe('auth security utilities', () => {
  it('hashes passwords with unique salts and verifies matching password', async () => {
    const first = await hashPassword('EduviaSecure1!');
    const second = await hashPassword('EduviaSecure1!');

    expect(first.salt).not.toBe(second.salt);
    expect(first.hash).not.toBe(second.hash);
    expect(first.hash).not.toContain('EduviaSecure1!');

    await expect(verifyPassword('EduviaSecure1!', first.salt, first.hash)).resolves.toBe(true);
    await expect(verifyPassword('WrongPassword!', first.salt, first.hash)).resolves.toBe(false);
  });

  it('validates session token and expiry timestamps', () => {
    const session = createAuthSession('Maya.Patel@University.EDU', false);
    expect(session.email).toBe('maya.patel@university.edu');
    expect(isSessionValid(session, session.issuedAt + 1000)).toBe(true);
    expect(isSessionValid(session, session.expiresAt + 1)).toBe(false);
    expect(isSessionValid(null)).toBe(false);
  });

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

  it('performs constant-time comparison accurately', () => {
    expect(timingSafeEqual('abcdef', 'abcdef')).toBe(true);
    expect(timingSafeEqual('abcdef', 'abcdeg')).toBe(false);
    expect(timingSafeEqual('abc', 'abcd')).toBe(false);
  });
});
