import { CheckCircle2, RotateCcw, ShieldCheck, SlidersHorizontal, Sparkles } from 'lucide-react';
import { DEFAULT_STUDENT_PROFILE } from '../data/benefits';
import { EnrollmentStatus, HousingType, IncomeTier, StudentProfile } from '../types/benefits';

interface EligibilityViewProps {
  profile: StudentProfile;
  onChangeProfile: (profile: StudentProfile) => void;
  eligibleCount: number;
  likelyCount: number;
  estimatedAnnualTotal: number;
  onViewMatchedBenefits: () => void;
}

export function EligibilityView({
  profile,
  onChangeProfile,
  eligibleCount,
  likelyCount,
  estimatedAnnualTotal,
  onViewMatchedBenefits,
}: EligibilityViewProps) {
  const update = <K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) => {
    onChangeProfile({ ...profile, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Real-Time Eligibility Matcher
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Tailor benefits to your student profile
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Update your academic standing, housing, and aid preferences below. Eduvia saves your
              settings locally on your device and recalculates every benefit match instantly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3.5 dark:border-emerald-900/60 dark:bg-emerald-950/40">
            <div>
              <span className="block text-xs font-medium text-emerald-700 dark:text-emerald-300">
                Estimated Matched Value
              </span>
              <span className="font-display text-2xl font-extrabold text-emerald-800 dark:text-emerald-200">
                ${estimatedAnnualTotal.toLocaleString()}
              </span>
            </div>
            <div className="h-9 w-px bg-emerald-200 dark:bg-emerald-800" />
            <div className="text-xs text-emerald-800 dark:text-emerald-200">
              <div>
                <strong>{eligibleCount}</strong> full matches
              </div>
              <div>
                <strong>{likelyCount}</strong> likely matches
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Academic Details */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-2 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Academic &amp; Living Details
            </h2>
            <button
              type="button"
              onClick={() => onChangeProfile(DEFAULT_STUDENT_PROFILE)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset defaults
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-name"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={profile.name}
                onChange={(e) => update('name', e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="profile-major"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Major / Program
              </label>
              <input
                id="profile-major"
                type="text"
                value={profile.major}
                onChange={(e) => update('major', e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* Enrollment Pills */}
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
                  onClick={() => update('enrollment', option.value)}
                  className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                    profile.enrollment === option.value
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Housing Pills */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Housing Situation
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
                  onClick={() => update('housing', option.value)}
                  className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                    profile.housing === option.value
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Income Tier & GPA */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Financial Need Tier
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { value: 'low', label: 'High Need' },
                    { value: 'moderate', label: 'Moderate' },
                    { value: 'standard', label: 'Standard' },
                  ] as { value: IncomeTier; label: string }[]
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => update('incomeTier', option.value)}
                    className={`rounded-xl border px-2 py-2.5 text-xs sm:text-sm font-medium transition ${
                      profile.incomeTier === option.value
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
              <div className="flex items-center justify-between">
                <label
                  htmlFor="profile-gpa"
                  className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  Cumulative GPA
                </label>
                <span className="font-display text-sm font-bold text-blue-600 dark:text-blue-400">
                  {profile.gpa.toFixed(2)}
                </span>
              </div>
              <input
                id="profile-gpa"
                type="range"
                min={2.0}
                max={4.0}
                step={0.05}
                value={profile.gpa}
                onChange={(e) => update('gpa', Number(e.target.value))}
                className="mt-3.5 w-full accent-blue-600 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>2.0</span>
                <span>3.0</span>
                <span>4.0</span>
              </div>
            </div>
          </div>
        </section>

        {/* Special Criteria Toggles */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="space-y-4">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Additional Criteria
            </h2>

            {(
              [
                {
                  key: 'isFirstGen',
                  title: 'First-Generation Student',
                  desc: 'Neither parent/guardian completed a 4-year degree.',
                },
                {
                  key: 'isPellEligible',
                  title: 'Pell Grant Eligible',
                  desc: 'Qualified for federal Pell Grant aid on FAFSA.',
                },
                {
                  key: 'isInternational',
                  title: 'International Student (F-1 / J-1)',
                  desc: 'Filters out Title IV-only grants automatically.',
                },
                {
                  key: 'hasDisabilitySupport',
                  title: 'Accessibility Services Registered',
                  desc: 'Highlights assistive tech & accommodation funds.',
                },
              ] as const
            ).map((item) => {
              const checked = profile[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() => update(item.key, !checked)}
                  className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                    checked
                      ? 'border-blue-200 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/30'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
                  }`}
                >
                  <div>
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                      {item.desc}
                    </span>
                  </div>
                  <span
                    className={`mt-0.5 flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition ${
                      checked ? 'bg-blue-600 justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'
                    }`}
                  >
                    <span className="h-5 w-5 rounded-full bg-white shadow-xs" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Stored privately in your browser — never shared externally.</span>
            </div>

            <button
              type="button"
              onClick={onViewMatchedBenefits}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 transition"
            >
              <Sparkles className="h-4 w-4" />
              <span>View {eligibleCount} Eligible Benefits</span>
              <CheckCircle2 className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
