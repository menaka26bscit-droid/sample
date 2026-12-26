import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BellRing,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  GraduationCap,
  HelpCircle,
  LogOut,
  Sparkles,
  TrendingUp,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { CATEGORY_META } from '../data/benefits';
import {
  Benefit,
  BenefitApplication,
  BenefitPillar,
  EligibilityResult,
  StudentProfile,
} from '../types/benefits';
import { formatCurrency } from '../utils/eligibility';
import { ActivityEntry } from './ActivitiesView';
import { CategoryIcon } from './CategoryIcon';
import { NavTab } from './Header';
import { StudentBenefitsSection } from './StudentBenefitsSection';

interface HomeViewProps {
  profile: StudentProfile;
  isRegistered: boolean;
  sessionEmail?: string;
  benefits: Benefit[];
  eligibilityMap: Map<string, EligibilityResult>;
  applicationsMap: Map<string, BenefitApplication>;
  savedIds: string[];
  savedCount: number;
  activities: ActivityEntry[];
  eligibleCount: number;
  totalBenefits: number;
  estimatedAnnualTotal: number;
  readyDocsCount: number;
  totalDocsCount: number;
  applications: BenefitApplication[];
  onNavigate: (tab: NavTab) => void;
  onSelectPillar: (pillar: BenefitPillar) => void;
  onToggleSave: (id: string) => void;
  onOpenBenefit: (benefit: Benefit) => void;
  onLogout: () => void;
}

export function HomeView({
  profile,
  isRegistered,
  sessionEmail,
  benefits,
  eligibilityMap,
  applicationsMap,
  savedIds,
  savedCount,
  activities,
  eligibleCount,
  totalBenefits,
  estimatedAnnualTotal,
  readyDocsCount,
  totalDocsCount,
  applications,
  onNavigate,
  onSelectPillar,
  onToggleSave,
  onOpenBenefit,
  onLogout,
}: HomeViewProps) {
  const firstName = profile.name.split(' ')[0];
  const approvedCount = applications.filter((a) => a.status === 'approved').length;
  const actionNeededApps = applications.filter((a) => a.status === 'action-needed');

  // Top 4 available benefits prioritized by eligibility score then value
  const availableBenefits = [...benefits]
    .sort((a, b) => {
      const sa = eligibilityMap.get(a.id)?.score ?? 0;
      const sb = eligibilityMap.get(b.id)?.score ?? 0;
      if (sb !== sa) return sb - sa;
      return b.estimatedValue - a.estimatedValue;
    })
    .slice(0, 4);

  // Urgent deadlines within 21 days
  const urgentBenefits = benefits
    .filter((b) => typeof b.daysUntilDeadline === 'number' && b.daysUntilDeadline <= 21)
    .sort((a, b) => (a.daysUntilDeadline ?? 999) - (b.daysUntilDeadline ?? 999))
    .slice(0, 2);

  const missingDocsCount = Math.max(0, totalDocsCount - readyDocsCount);

  const quickNav: {
    tab: NavTab;
    label: string;
    detail: string;
    icon: typeof GraduationCap;
    iconClass: string;
  }[] = [
    {
      tab: 'benefits',
      label: 'Student Benefits',
      detail: `${eligibleCount}/${totalBenefits} matched`,
      icon: GraduationCap,
      iconClass: 'bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400',
    },
    {
      tab: 'eligibility',
      label: 'Eligibility',
      detail: `GPA ${profile.gpa.toFixed(2)}`,
      icon: ClipboardCheck,
      iconClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400',
    },
    {
      tab: 'documents',
      label: 'Documents',
      detail: `${readyDocsCount}/${totalDocsCount} ready`,
      icon: FileText,
      iconClass: 'bg-violet-50 text-violet-600 dark:bg-violet-950/70 dark:text-violet-400',
    },
    {
      tab: 'activities',
      label: 'Activities',
      detail: `${activities.length} logs`,
      icon: Activity,
      iconClass: 'bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400',
    },
    {
      tab: 'progress',
      label: 'Progress',
      detail: `${applications.length} active`,
      icon: TrendingUp,
      iconClass: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Dashboard Welcome + KPI Strip */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {profile.year} · {profile.major}
              {sessionEmail ? ` · ${sessionEmail}` : ''}
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {firstName}&apos;s Student Dashboard
            </h1>
            <p className="mt-1 max-w-xl text-sm text-slate-600 dark:text-slate-300">
              View your available student benefits, track important updates, and manage
              applications from one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                isRegistered
                  ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  : 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>{isRegistered ? 'Account' : 'Register'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('saved')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Bookmark className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>Saved ({savedCount})</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guides')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <HelpCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Guides</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Wallet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>Matched Aid Value</span>
            </div>
            <p className="font-display mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
              {formatCurrency(estimatedAnnualTotal)}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Available Benefits</span>
            </div>
            <p className="font-display mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
              {eligibleCount}{' '}
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                of {totalBenefits} eligible
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <FileCheck2 className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <span>Documents Ready</span>
            </div>
            <p className="font-display mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
              {readyDocsCount}/{totalDocsCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <TrendingUp className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>Applications</span>
            </div>
            <p className="font-display mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
              {applications.length}{' '}
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                ({approvedCount} approved)
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Main Dashboard Grid: Available Benefits + Important Updates */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Available Benefits Panel */}
        <section
          aria-label="Available benefits"
          className="min-w-0 rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Available Benefits for You
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Top programs matched to your {profile.enrollment} student profile
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('benefits')}
              className="inline-flex items-center gap-1 rounded-xl bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 transition"
            >
              <span>View All ({totalBenefits})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            {availableBenefits.map((benefit) => {
              const cat = CATEGORY_META[benefit.category];
              const elig = eligibilityMap.get(benefit.id);
              const app = applicationsMap.get(benefit.id);
              const isSaved = savedIds.includes(benefit.id);

              return (
                <article
                  key={benefit.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 transition hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/30 dark:hover:border-blue-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${cat.badgeClass}`}
                      >
                        <CategoryIcon category={benefit.category} className="h-3 w-3" />
                        {cat.shortLabel}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          {elig?.score ?? 100}% match
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleSave(benefit.id)}
                          aria-label={isSaved ? `Unsave ${benefit.title}` : `Save ${benefit.title}`}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                            isSaved
                              ? 'border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-400'
                              : 'border-slate-200 bg-white text-slate-400 hover:text-slate-700 dark:border-slate-700 dark:bg-slate-800'
                          }`}
                        >
                          <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    <h3 className="font-display mt-2.5 text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                      {benefit.shortDescription}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-slate-200/70 pt-3 dark:border-slate-800">
                    <div>
                      <span className="font-display block text-sm font-bold text-slate-900 dark:text-white">
                        {benefit.valueLabel}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {benefit.deadline === 'Rolling'
                          ? 'Rolling review'
                          : `Due ${benefit.deadline}`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenBenefit(benefit)}
                      className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition"
                    >
                      {app ? 'View Status' : 'Apply'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Important Updates Panel */}
        <section
          aria-label="Important updates"
          className="flex min-w-0 flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BellRing className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400" />
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Important Updates
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                All Activity
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {/* Action-Needed Alerts */}
              {actionNeededApps.map((app) => {
                const benefit = benefits.find((b) => b.id === app.benefitId);
                if (!benefit) return null;
                return (
                  <div
                    key={app.id}
                    className="rounded-2xl border border-amber-200/90 bg-amber-50/80 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/35"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                          <p className="text-xs font-bold text-amber-950 dark:text-amber-100">
                            Action Required: {benefit.title}
                          </p>
                          <p className="mt-0.5 text-xs text-amber-800 dark:text-amber-200">
                            {app.applicantNote || 'Updated verification document requested.'}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenBenefit(benefit)}
                        className="shrink-0 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-700"
                      >
                        Resolve
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Urgent Deadlines */}
              {urgentBenefits.map((benefit) => (
                <div
                  key={`due-${benefit.id}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-3.5 dark:border-blue-900/50 dark:bg-blue-950/30"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        Deadline Approaching: {benefit.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        Due {benefit.deadline} · {benefit.daysUntilDeadline} days left
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBenefit(benefit)}
                    className="shrink-0 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300"
                  >
                    Open
                  </button>
                </div>
              ))}

              {/* Missing Documents Reminder */}
              {missingDocsCount > 0 && (
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex items-start gap-2.5">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {missingDocsCount} verification{' '}
                        {missingDocsCount === 1 ? 'document' : 'documents'} pending
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        Upload once in your Document Vault to speed up future applications.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('documents')}
                    className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    Upload
                  </button>
                </div>
              )}

              {/* Latest Activity Entries */}
              {activities.slice(0, 2).map((act) => (
                <div
                  key={act.id}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/25"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                        {act.title}
                      </p>
                      <span className="shrink-0 text-[10px] text-slate-400">{act.timestamp}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {act.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
          >
            <span>Open Application Progress Tracker</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </section>
      </div>

      <StudentBenefitsSection
        benefits={benefits}
        eligibilityMap={eligibilityMap}
        onSelectPillar={onSelectPillar}
      />

      {/* Quick Navigation Strip */}
      <section aria-label="Workspace sections" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {quickNav.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 text-left shadow-xs transition hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconClass}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="font-display block truncate text-sm font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {item.label}
                </span>
                <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                  {item.detail}
                </span>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
