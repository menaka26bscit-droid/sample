export interface LoginGuardState {
  failedAttempts: number;
  lockUntil: number | null;
}

export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 60_000;

export function isLockedOut(guard: LoginGuardState, now = Date.now()): boolean {
  return typeof guard.lockUntil === 'number' && guard.lockUntil > now;
}

export function getRemainingLockSeconds(guard: LoginGuardState, now = Date.now()): number {
  if (!isLockedOut(guard, now)) return 0;
  return Math.ceil(((guard.lockUntil ?? now) - now) / 1000);
}

export function recordFailedAttempt(
  guard: LoginGuardState,
  now = Date.now()
): LoginGuardState {
  const nextAttempts = guard.failedAttempts + 1;
  if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
    return {
      failedAttempts: nextAttempts,
      lockUntil: now + LOCKOUT_DURATION_MS,
    };
  }
  return {
    failedAttempts: nextAttempts,
    lockUntil: null,
  };
}

export const INITIAL_LOGIN_GUARD: LoginGuardState = {
  failedAttempts: 0,
  lockUntil: null,
};
