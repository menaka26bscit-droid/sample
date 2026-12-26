import { describe, expect, it } from 'vitest';
import {
  getPasswordStrength,
  RegistrationFormValues,
  validateRegistration,
} from './registration';

const VALID_FORM: RegistrationFormValues = {
  fullName: 'Maya Patel',
  email: 'maya.patel@university.edu',
  password: 'StrongPass1!',
  confirmPassword: 'StrongPass1!',
  institution: 'State University',
  studentId: 'STU-2027-0412',
  year: 'Junior',
  major: 'Computer Science',
  enrollment: 'full-time',
  housing: 'off-campus',
  acceptedTerms: true,
};

describe('validateRegistration', () => {
  it('returns no errors for a complete valid registration form', () => {
    expect(validateRegistration(VALID_FORM)).toEqual({});
  });

  it('does not require a new password when updating an authenticated account', () => {
    expect(
      validateRegistration(
        { ...VALID_FORM, password: '', confirmPassword: '' },
        false
      )
    ).toEqual({});
  });

  it('flags invalid email, short password, mismatched confirm password, and missing terms', () => {
    const errors = validateRegistration({
      ...VALID_FORM,
      fullName: 'A',
      email: 'not-an-email',
      password: '123',
      confirmPassword: '456',
      acceptedTerms: false,
    });

    expect(errors.fullName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.password).toBeDefined();
    expect(errors.confirmPassword).toBeDefined();
    expect(errors.acceptedTerms).toBeDefined();
  });

  it('evaluates password strength levels accurately', () => {
    expect(getPasswordStrength('short').label).toBe('Too short');
    expect(getPasswordStrength('lowercaseonly').label).toBe('Weak');
    expect(getPasswordStrength('Password1').label).toBe('Fair');
    expect(getPasswordStrength('Password1!').label).toBe('Strong');
  });
});
