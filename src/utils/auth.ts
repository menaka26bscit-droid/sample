import { RegisteredAccount } from '../types/benefits';

export interface StoredCredential {
  email: string;
  salt: string;
  hash: string;
  account: RegisteredAccount;
}

export interface AuthSession {
  token: string;
  email: string;
  issuedAt: number;
  expiresAt: number;
}

export interface LoginGuardState {
  failedAttempts: number;
  lockUntil: number | null;
}

export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 60_000;
const PBKDF2_ITERATIONS = 100_000;

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function generateRandomHex(byteLength = 16): string {
  const bytes = new Uint8Array(byteLength);
  globalThis.crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function hashPassword(
  password: string,
  existingSalt?: string
): Promise<{ salt: string; hash: string }> {
  const salt = existingSalt ?? generateRandomHex(16);
  const encoder = new TextEncoder();
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );

  const saltBytes = hexToBytes(salt);
  const saltBuffer = new Uint8Array(saltBytes).buffer;

  const derivedBits = await globalThis.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBuffer,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );

  return {
    salt,
    hash: bytesToHex(new Uint8Array(derivedBits)),
  };
}

export async function verifyPassword(
  password: string,
  salt: string,
  expectedHash: string
): Promise<boolean> {
  if (!password || !salt || !expectedHash) return false;
  const derived = await hashPassword(password, salt);
  return timingSafeEqual(derived.hash, expectedHash);
}

export function createAuthSession(email: string, rememberMe: boolean): AuthSession {
  const now = Date.now();
  const ttlHours = rememberMe ? 24 * 7 : 12;
  return {
    token: generateRandomHex(24),
    email: email.trim().toLowerCase(),
    issuedAt: now,
    expiresAt: now + ttlHours * 60 * 60 * 1000,
  };
}

export function isSessionValid(session: AuthSession | null, now = Date.now()): boolean {
  if (!session) return false;
  if (!session.token || session.token.length < 32) return false;
  if (!session.email) return false;
  return session.expiresAt > now;
}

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
