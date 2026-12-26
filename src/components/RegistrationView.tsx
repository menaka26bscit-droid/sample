import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import {
  EnrollmentStatus,
  HousingType,
  RegisteredAccount,
  StudentProfile,
} from '../types/benefits';
import {
  getPasswordStrength,
  RegistrationErrors,
  RegistrationFormValues,
  validateRegistration,
} from '../utils/registration';

export type RegistrationResult =
  | { success: true; confirmationRequired: boolean }
  | { success: false; error: string };

interface RegistrationViewProps {
  profile: StudentProfile;
  registeredAccount: RegisteredAccount | null;
  isAuthenticated: boolean;
  currentEmail: string;
  onCompleteRegistration: (
    account: RegisteredAccount,
    password: string
  ) => Promise<RegistrationResult>;
  onGoHome: () => void;
  onExploreBenefits: () => void;
  onBackToLogin?: () => void;
  serviceMessage?: string | null;
}

const YEARS: StudentProfile['year'][] = [
  'Freshman',
  'Sophomore',
  'Junior',
  'Senior',
  'Graduate',
];

export function RegistrationView({
  profile,
  registeredAccount,
  isAuthenticated,
  currentEmail,
  onCompleteRegistration,
  onGoHome,
  onExploreBenefits,
  onBackToLogin,
  serviceMessage,
}: RegistrationViewProps) {
  const [values, setValues] = useState<RegistrationFormValues>({
    fullName: registeredAccount?.fullName ?? profile.name,
    email: currentEmail || registeredAccount?.email || '',
    password: '',
    confirmPassword: '',
    institution: registeredAccount?.institution ?? 'State University',
    studentId: registeredAccount?.studentId ?? '',
    year: registeredAccount?.year ?? profile.year,
    major: registeredAccount?.major ?? profile.major,
    enrollment: registeredAccount?.enrollment ?? profile.enrollment,
    housing: registeredAccount?.housing ?? profile.housing,
    acceptedTerms: Boolean(registeredAccount),
  });

  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [confirmationRequired, setConfirmationRequired] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const strength = getPasswordStrength(values.password);

  const updateField = <K extends keyof RegistrationFormValues>(
    key: K,
    value: RegistrationFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const nextErrors = validateRegistration(values, !isAuthenticated);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const account: RegisteredAccount = {
        fullName: values.fullName.trim(),
        email: values.email.trim().toLowerCase(),
        institution: values.institution.trim(),
        studentId: values.studentId.trim(),
        year: values.year,
        major: values.major.trim(),
        enrollment: values.enrollment,
        housing: values.housing,
        registeredAt: today,
      };
      const result = await onCompleteRegistration(account, values.password);
      if (!result.success) {
        setSubmitError(result.error);
        return;
      }
      setSubmittedEmail(account.email);
      setConfirmationRequired(result.confirmationRequired);
      setJustSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Registration could not be completed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header Banner */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <UserPlus className="h-3.5 w-3.5" />
              Student Registration
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {isAuthenticated
                ? 'Update your Eduvia student account'
                : 'Create your Eduvia student account'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {isAuthenticated
                ? 'Keep your academic details current to personalize benefit matches and pre-fill applications.'
                : 'Register with your student email, password, and academic details to personalize benefit matches and pre-fill applications.'}
            </p>
          </div>

          {isAuthenticated && (
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
              <div className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>Account Active</span>
              </div>
              <p className="mt-0.5 text-[11px]">{currentEmail}</p>
            </div>
          )}
        </div>
      </section>

      {serviceMessage && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
        >
          {serviceMessage}
        </div>
      )}

      {justSubmitted && (
        <section
          role="status"
          className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/70 dark:bg-emerald-950/40"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="text-sm font-bold text-emerald-900 dark:text-emerald-100">
                {confirmationRequired
                  ? `Account created for ${submittedEmail}`
                  : `Registration saved for ${registeredAccount?.fullName ?? submittedEmail}`}
              </p>
              <p className="text-xs text-emerald-800 dark:text-emerald-200">
                {confirmationRequired
                  ? 'Check your email for a confirmation link, then return here to sign in.'
                  : 'Your profile and eligibility matches have been updated across Eduvia.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {confirmationRequired ? (
              onBackToLogin && (
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Back to Sign In
                </button>
              )
            ) : (
              <>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200"
                >
                  Go to Home
                </button>
                <button
                  type="button"
                  onClick={onExploreBenefits}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <span>Explore Benefits</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </section>
      )}

      {submitError && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
        >
          {submitError}
        </div>
      )}

      {/* Registration Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Section 1: Credentials */}
        <div className="space-y-4">
          <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              1. Account Credentials
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAuthenticated
                ? 'Your sign-in email is managed by secure authentication.'
                : 'Used to identify your student account and protect your benefit packets.'}
            </p>
          </div>

          <div className={`grid gap-4 ${isAuthenticated ? '' : 'sm:grid-cols-2'}`}>
            {/* Full Name */}
            <div>
              <label
                htmlFor="reg-fullname"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Full Name *
              </label>
              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-fullname"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g. Maya Patel"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-white ${
                    errors.fullName
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700'
                  }`}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Student Email *
              </label>
              <div className="relative mt-1.5">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  value={isAuthenticated ? currentEmail : values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  readOnly={isAuthenticated}
                  aria-describedby={isAuthenticated ? 'reg-email-help' : undefined}
                  placeholder="you@university.edu"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-white ${
                    errors.email
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : `border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700 ${isAuthenticated ? 'cursor-not-allowed opacity-70' : ''}`
                  }`}
                />
              </div>
              {isAuthenticated && (
                <p id="reg-email-help" className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Sign-in email changes require a separate verification flow.
                </p>
              )}
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            {!isAuthenticated && (
            <>
            {/* Password */}
            <div>
              <label
                htmlFor="reg-password"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Password *
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={values.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="Minimum 8 characters"
                  aria-invalid={Boolean(errors.password)}
                  className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-white ${
                    errors.password
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {values.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="grid flex-1 grid-cols-3 gap-1">
                    {[1, 2, 3].map((step) => (
                      <span
                        key={step}
                        className={`h-1.5 rounded-full ${
                          strength.score >= step
                            ? strength.score === 3
                              ? 'bg-emerald-500'
                              : strength.score === 2
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {strength.label}
                  </span>
                </div>
              )}
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Confirm Password *
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-confirm-password"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={values.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Re-enter password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-white ${
                    errors.confirmPassword
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
            </>
            )}
          </div>
        </div>

        {/* Section 2: Basic Student Details */}
        <div className="space-y-4">
          <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              2. Basic Student Details
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Automatically syncs with your Eduvia Eligibility Checker and benefit applications.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Institution */}
            <div>
              <label
                htmlFor="reg-institution"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                College / University *
              </label>
              <div className="relative mt-1.5">
                <Building2
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-institution"
                  type="text"
                  value={values.institution}
                  onChange={(e) => updateField('institution', e.target.value)}
                  placeholder="e.g. State University"
                  aria-invalid={Boolean(errors.institution)}
                  className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-white ${
                    errors.institution
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700'
                  }`}
                />
              </div>
              {errors.institution && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.institution}
                </p>
              )}
            </div>

            {/* Student ID */}
            <div>
              <label
                htmlFor="reg-student-id"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Student ID (Optional)
              </label>
              <input
                id="reg-student-id"
                type="text"
                value={values.studentId}
                onChange={(e) => updateField('studentId', e.target.value)}
                placeholder="e.g. STU-2027-0412"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {/* Major */}
            <div>
              <label
                htmlFor="reg-major"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Major / Program *
              </label>
              <div className="relative mt-1.5">
                <GraduationCap
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="reg-major"
                  type="text"
                  value={values.major}
                  onChange={(e) => updateField('major', e.target.value)}
                  placeholder="e.g. Computer Science"
                  aria-invalid={Boolean(errors.major)}
                  className={`w-full rounded-xl border bg-slate-50/70 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-white ${
                    errors.major
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-700'
                  }`}
                />
              </div>
              {errors.major && (
                <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errors.major}
                </p>
              )}
            </div>

            {/* Academic Year */}
            <div>
              <label
                htmlFor="reg-year"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Academic Year
              </label>
              <select
                id="reg-year"
                value={values.year}
                onChange={(e) =>
                  updateField('year', e.target.value as StudentProfile['year'])
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Enrollment & Housing Pills */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Enrollment Status
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { value: 'full-time', label: 'Full-Time' },
                    { value: 'part-time', label: 'Part-Time' },
                    { value: 'graduate', label: 'Graduate' },
                  ] as { value: EnrollmentStatus; label: string }[]
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateField('enrollment', option.value)}
                    className={`rounded-xl border px-2 py-2.5 text-xs sm:text-sm font-medium transition ${
                      values.enrollment === option.value
                        ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Housing Type
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { value: 'on-campus', label: 'On-Campus' },
                    { value: 'off-campus', label: 'Off-Campus' },
                    { value: 'commuter', label: 'Commuter' },
                  ] as { value: HousingType; label: string }[]
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateField('housing', option.value)}
                    className={`rounded-xl border px-2 py-2.5 text-xs sm:text-sm font-medium transition ${
                      values.housing === option.value
                        ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Terms & Submit */}
        <div className="space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
          <div>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={values.acceptedTerms}
                onChange={(e) => updateField('acceptedTerms', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                I agree to the Eduvia student privacy notice and confirm that my academic details
                are accurate for eligibility matching.
              </span>
            </label>
            {errors.acceptedTerms && (
              <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                {errors.acceptedTerms}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>Password authentication is handled by Supabase Auth.</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {onBackToLogin && (
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition"
                >
                  Back to Sign In
                </button>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition"
              >
                <UserPlus className="h-4 w-4" />
                <span>
                  {isSubmitting
                    ? 'Saving...'
                    : registeredAccount
                      ? 'Save Registration Updates'
                      : 'Complete Registration'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
