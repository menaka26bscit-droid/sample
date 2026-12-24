import {
  Activity,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HelpCircle,
  LogOut,
  TrendingUp,
  UserPlus,
} from 'lucide-react';
import { BenefitApplication, StudentProfile } from '../types/benefits';
import { formatCurrency } from '../utils/eligibility';
import { NavTab } from './Header';

interface HomeViewProps {
  profile: StudentProfile;
  isRegistered: boolean;
  sessionEmail?: string;
  eligibleCount: number;
  totalBenefits: number;
  estimatedAnnualTotal: number;
  readyDocsCount: number;
  totalDocsCount: number;
  activitiesCount: number;
  applications: BenefitApplication[];
  savedCount: number;
  onNavigate: (tab: NavTab) => void;
  onLogout: () => void;
}

export function HomeView({
  profile,
  isRegistered,
  sessionEmail,
  eligibleCount,
  totalBenefits,
  estimatedAnnualTotal,
  readyDocsCount,
  totalDocsCount,
  activitiesCount,
  applications,
  savedCount,
  onNavigate,
  onLogout,
}: HomeViewProps) {
  const firstName = profile.name.split(' ')[0];
  const approvedCount = applications.filter((a) => a.status === 'approved').length;
  const actionNeededCount = applications.filter((a) => a.status === 'action-needed').length;

  const navCards: {
    tab: NavTab;
    title: string;
    subtitle: string;
    metric: string;
    icon: typeof GraduationCap;
    iconBg: string;
  }[] = [
    {
      tab: 'benefits',
      title: 'Student Benefits',
      subtitle: 'Browse scholarships, housing stipends, tech perks, transit, and wellness aid.',
      metric: `${eligibleCount} of ${totalBenefits} matched`,
      icon: GraduationCap,
      iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400',
    },
    {
      tab: 'eligibility',
      title: 'Eligibility',
      subtitle: 'Update enrollment, GPA, housing, and financial need to refine matches.',
      metric: `Up to ${formatCurrency(estimatedAnnualTotal)}`,
      icon: ClipboardCheck,
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400',
    },
    {
      tab: 'documents',
      title: 'Documents',
      subtitle: 'Manage transcripts, FAFSA summaries, IDs, and lease verification files.',
      metric: `${readyDocsCount} of ${totalDocsCount} ready`,
      icon: FileText,
      iconBg: 'bg-violet-50 text-violet-600 dark:bg-violet-950/70 dark:text-violet-400',
    },
    {
      tab: 'activities',
      title: 'Activities',
      subtitle: 'Review recent submissions, document updates, and upcoming deadlines.',
      metric: `${activitiesCount} recent updates`,
      icon: Activity,
      iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400',
    },
    {
      tab: 'progress',
      title: 'Progress',
      subtitle: 'Track application stages from draft to review and final approval.',
      metric: `${applications.length} active · ${approvedCount} approved`,
      icon: TrendingUp,
      iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Simple Clean Welcome Banner */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {profile.year} · {profile.major}
              {sessionEmail ? ` · ${sessionEmail}` : ''}
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Welcome, {firstName}
            </h1>
            <p className="mt-1.5 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Choose a section below to explore student benefits, verify eligibility, organize
              documents, check activities, or track your progress.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
                isRegistered
                  ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  : 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>{isRegistered ? 'Student Account' : 'Register'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('saved')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Bookmark className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Saved ({savedCount})</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guides')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <HelpCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>Guides &amp; FAQ</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2 text-xs sm:text-sm font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {actionNeededCount > 0 && (
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-amber-900/60 dark:bg-amber-950/30">
            <p className="text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
              You have <strong>{actionNeededCount}</strong> application awaiting an updated
              document in Progress.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl bg-amber-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-700 transition"
            >
              <span>Review Now</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </section>

      {/* 5 Clean Navigation Cards */}
      <section aria-label="Main sections" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {navCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.tab}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </div>

                <h2 className="font-display mt-4 text-lg font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.subtitle}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {card.metric}
                </span>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
