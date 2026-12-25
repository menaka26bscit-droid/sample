import { ArrowUpRight, Bookmark, Calendar, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { CATEGORY_META } from '../data/benefits';
import { Benefit, BenefitApplication, EligibilityResult } from '../types/benefits';
import { CategoryIcon } from './CategoryIcon';

interface BenefitCardProps {
  benefit: Benefit;
  eligibility: EligibilityResult;
  isSaved: boolean;
  application?: BenefitApplication;
  onToggleSave: (id: string) => void;
  onOpenDetail: (benefit: Benefit) => void;
}

export function BenefitCard({
  benefit,
  eligibility,
  isSaved,
  application,
  onToggleSave,
  onOpenDetail,
}: BenefitCardProps) {
  const categoryMeta = CATEGORY_META[benefit.category];
  const isUrgent =
    typeof benefit.daysUntilDeadline === 'number' && benefit.daysUntilDeadline <= 14;

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300/80 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700/70">
      <div>
        {/* Top Row: Category Pill + Match Badge + Bookmark */}
        <div className="flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${categoryMeta.badgeClass}`}
          >
            <CategoryIcon category={benefit.category} className="h-3.5 w-3.5" />
            <span>{categoryMeta.label}</span>
          </span>

          <div className="flex items-center gap-1.5">
            <EligibilityPill eligibility={eligibility} />
            <button
              type="button"
              onClick={() => onToggleSave(benefit.id)}
              aria-label={isSaved ? `Remove ${benefit.title} from saved` : `Save ${benefit.title}`}
              aria-pressed={isSaved}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isSaved
                  ? 'border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-400'
                  : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & Provider */}
        <button
          type="button"
          onClick={() => onOpenDetail(benefit)}
          className="mt-3.5 block w-full text-left focus:outline-none"
        >
          <h3 className="font-display text-base font-bold leading-snug text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400 transition-colors">
            {benefit.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {benefit.provider}
          </p>
        </button>

        {/* Description */}
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {benefit.shortDescription}
        </p>

        {/* Tags */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {benefit.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Info + Action */}
      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="block text-[11px] uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Benefit Value
            </span>
            <span className="font-display text-base font-bold text-slate-900 dark:text-white">
              {benefit.valueLabel}
            </span>
          </div>

          <div className="text-right">
            <span className="block text-[11px] uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Deadline
            </span>
            <span
              className={`inline-flex items-center gap-1 font-medium ${
                isUrgent
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              {benefit.deadline === 'Rolling' ? (
                <>
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Rolling
                </>
              ) : (
                <>
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDeadline(benefit.deadline)}
                  {isUrgent && ` (${benefit.daysUntilDeadline}d left)`}
                </>
              )}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetail(benefit)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              application
                ? 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
                : 'bg-blue-600 text-white shadow-xs hover:bg-blue-700 active:scale-[0.99]'
            }`}
          >
            {application ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {application.status === 'draft'
                    ? 'Continue Draft'
                    : application.status === 'action-needed'
                      ? 'Action Needed'
                      : 'View Application'}
                </span>
              </>
            ) : (
              <>
                <span>View Details & Apply</span>
                <ArrowUpRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

function EligibilityPill({ eligibility }: { eligibility: EligibilityResult }) {
  if (eligibility.status === 'eligible') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
        <Sparkles className="h-3 w-3" aria-hidden="true" />
        Eligible · {eligibility.score}%
      </span>
    );
  }
  if (eligibility.status === 'likely') {
    return (
      <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
        {eligibility.score}% Match
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
      Check Criteria
    </span>
  );
}

function formatDeadline(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
