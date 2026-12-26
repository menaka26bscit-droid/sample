import { EnrollmentStatus, HousingType, StudentProfile } from '../types/benefits';

export interface RegistrationFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  institution: string;
  studentId: string;
  year: StudentProfile['year'];
  major: string;
  enrollment: EnrollmentStatus;
  housing: HousingType;
  acceptedTerms: boolean;
}

export type RegistrationErrors = Partial<Record<keyof RegistrationFormValues, string>>;

export interface PasswordStrength {
  score: 0 | 1 | 2 | 3;
  label: 'Too short' | 'Weak' | 'Fair' | 'Strong';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getPasswordStrength(password: string): PasswordStrength {
  if (password.length < 8) {
    return { score: 0, label: 'Too short' };
  }
  let checks = 0;
  if (/[A-Z]/.test(password)) checks += 1;
  if (/[0-9]/.test(password)) checks += 1;
  if (/[^A-Za-z0-9]/.test(password)) checks += 1;

  if (checks <= 1) return { score: 1, label: 'Weak' };
  if (checks === 2) return { score: 2, label: 'Fair' };
  return { score: 3, label: 'Strong' };
}

export function validateRegistration(
  values: RegistrationFormValues,
  requirePassword = true
): RegistrationErrors {
  const errors: RegistrationErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid student email address.';
  }

  if (requirePassword) {
    if (values.password.length < 8) {
      errors.password = 'Password must be at least 8 characters long.';
    }

    if (values.confirmPassword !== values.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }
  }

  if (values.institution.trim().length < 2) {
    errors.institution = 'Please enter your college or university name.';
  }

  if (values.major.trim().length < 2) {
    errors.major = 'Please enter your major or field of study.';
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = 'Please accept the Eduvia student privacy terms to continue.';
  }

  return errors;
}
