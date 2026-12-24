import { useEffect, useState } from 'react';
import { ArrowRight, GraduationCap, HeartHandshake, Laptop, Sparkles } from 'lucide-react';
import { EduviaLogo } from './EduviaLogo';

interface SplashScreenProps {
  studentName?: string;
  onFinish: () => void;
  onRegister?: () => void;
}

const HIGHLIGHTS = [
  { icon: GraduationCap, label: 'Tuition & Grants' },
  { icon: HeartHandshake, label: 'Housing & Wellness' },
  { icon: Laptop, label: 'Tech & Transit Perks' },
];

export function SplashScreen({ studentName, onFinish, onRegister }: SplashScreenProps) {
  const [isLeaving, setIsLeaving] = useState(false);

  const handleDismiss = (afterLeave?: () => void) => {
    if (isLeaving) return;
    setIsLeaving(true);
    window.setTimeout(() => {
      onFinish();
      afterLeave?.();
    }, 360);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      handleDismiss();
    }, 3400);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const firstName = studentName?.trim().split(' ')[0];

  return (
    <div
      role="region"
      aria-label="Eduvia welcome splash screen"
      className={`fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-between overflow-hidden bg-slate-50 px-5 py-8 transition-all duration-350 dark:bg-slate-950 ${
        isLeaving ? 'pointer-events-none scale-[1.02] opacity-0' : 'opacity-100'
      }`}
    >
      {/* Ambient background gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-500/20" />
        <div className="absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/10" />
      </div>

      {/* Top Skip Action */}
      <div className="relative z-10 flex w-full max-w-2xl items-center justify-end">
        <button
          type="button"
          onClick={() => handleDismiss()}
          className="rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-slate-600 backdrop-blur-sm transition hover:bg-white hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-white"
        >
          Skip
        </button>
      </div>

      {/* Center Hero Content */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Animated Logo Badge */}
        <div className="animate-splash-float">
          <div className="relative inline-flex items-center justify-center rounded-[2rem] bg-white/80 p-3 shadow-xl shadow-blue-900/5 ring-1 ring-slate-200/80 backdrop-blur-md dark:bg-slate-900/80 dark:ring-slate-800">
            <EduviaLogo size="lg" showWordmark={false} />
          </div>
        </div>

        {/* Wordmark */}
        <h1
          className="font-display animate-splash-fade-up mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white"
          style={{ animationDelay: '80ms' }}
        >
          Eduvia
        </h1>

        {/* Tagline Pill */}
        <div
          className="animate-splash-fade-up mt-3 inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-xs sm:text-sm dark:border-blue-800/80 dark:bg-blue-950/70 dark:text-blue-300"
          style={{ animationDelay: '160ms' }}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Unlock Every Student Benefit You&apos;ve Earned</span>
        </div>

        {/* Welcome Message */}
        <div
          className="animate-splash-fade-up mt-6 space-y-2.5"
          style={{ animationDelay: '240ms' }}
        >
          <p className="font-display text-lg font-bold text-slate-800 sm:text-xl dark:text-slate-100">
            {firstName ? `Welcome back, ${firstName}!` : 'Welcome to your student benefits hub'}
          </p>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Discover verified scholarships, housing relief, transit passes, tech perks, and
            campus wellness support — matched to your profile in seconds.
          </p>
        </div>

        {/* Category Highlight Strip */}
        <div
          className="animate-splash-fade-up mt-7 flex flex-wrap items-center justify-center gap-2"
          style={{ animationDelay: '320ms' }}
        >
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/85 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/85 dark:text-slate-200"
            >
              <Icon className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        {/* Primary Action CTA */}
        <div
          className="animate-splash-fade-up mt-8 flex w-full max-w-xs flex-col gap-2.5"
          style={{ animationDelay: '400ms' }}
        >
          <button
            type="button"
            onClick={() => handleDismiss()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99]"
          >
            <span>Explore My Benefits</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          {onRegister && (
            <button
              type="button"
              onClick={() => handleDismiss(onRegister)}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition"
            >
              New student? Create an account
            </button>
          )}
        </div>
      </div>

      {/* Bottom Loading / Progress Indicator */}
      <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-2">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90 dark:bg-slate-800">
          <div className="animate-splash-progress h-full w-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500" />
        </div>
        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
          Preparing your personalized benefits dashboard…
        </span>
      </div>
    </div>
  );
}
