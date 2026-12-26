import { Activity, ArrowRight, Calendar, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Benefit } from '../types/benefits';
import { BenefitsLearningActivity } from './BenefitsLearningActivity';

export interface ActivityEntry {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  type: 'application' | 'document' | 'profile' | 'saved';
}

interface ActivitiesViewProps {
  activities: ActivityEntry[];
  benefits: Benefit[];
  onOpenBenefit: (benefit: Benefit) => void;
  onQuizComplete?: (score: number, totalQuestions: number) => void;
}

export function ActivitiesView({
  activities,
  benefits,
  onOpenBenefit,
  onQuizComplete,
}: ActivitiesViewProps) {
  const upcomingDeadlines = benefits
    .filter((b) => typeof b.daysUntilDeadline === 'number')
    .sort((a, b) => (a.daysUntilDeadline ?? 999) - (b.daysUntilDeadline ?? 999))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
          <Activity className="h-3.5 w-3.5" />
          Activities &amp; Deadlines
        </span>
        <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Recent activity &amp; upcoming dates
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Stay on top of your latest submissions, document updates, and approaching priority
          deadlines.
        </p>
      </section>

      <BenefitsLearningActivity
        benefits={benefits}
        onOpenBenefit={onOpenBenefit}
        onQuizComplete={onQuizComplete}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Recent Activity Feed */}
        <section className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Activity Timeline
          </h2>

          <ol className="mt-4 space-y-4">
            {activities.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                  {item.type === 'profile' ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Upcoming Deadlines */}
        <section className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Priority Deadlines
            </h2>
          </div>

          <div className="mt-4 space-y-3">
            {upcomingDeadlines.map((benefit) => {
              const urgent = (benefit.daysUntilDeadline ?? 99) <= 14;
              return (
                <button
                  key={benefit.id}
                  type="button"
                  onClick={() => onOpenBenefit(benefit)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200/80 p-3 text-left transition hover:border-blue-300 hover:bg-blue-50/30 dark:border-slate-800 dark:hover:border-blue-800"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {benefit.title}
                    </p>
                    <p
                      className={`mt-0.5 text-xs font-medium ${
                        urgent
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      Due {benefit.deadline} · {benefit.daysUntilDeadline} days left
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
