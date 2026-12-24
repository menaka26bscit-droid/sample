import { Bookmark } from 'lucide-react';
import { Benefit, BenefitApplication, EligibilityResult } from '../types/benefits';
import { formatCurrency } from '../utils/eligibility';
import { BenefitCard } from './BenefitCard';

interface SavedViewProps {
  savedBenefits: Benefit[];
  eligibilityMap: Map<string, EligibilityResult>;
  applicationsMap: Map<string, BenefitApplication>;
  onToggleSave: (id: string) => void;
  onOpenBenefit: (benefit: Benefit) => void;
  onExploreBenefits: () => void;
}

export function SavedView({
  savedBenefits,
  eligibilityMap,
  applicationsMap,
  onToggleSave,
  onOpenBenefit,
  onExploreBenefits,
}: SavedViewProps) {
  const savedTotal = savedBenefits.reduce((sum, b) => sum + b.estimatedValue, 0);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <Bookmark className="h-3.5 w-3.5" />
              Saved Shortlist
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Your bookmarked benefits
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Keep track of grants, stipends, and perks you plan to apply for this semester.
            </p>
          </div>

          {savedBenefits.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-right dark:border-slate-800 dark:bg-slate-800/50">
              <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Combined Value
              </span>
              <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                {formatCurrency(savedTotal)}
              </span>
            </div>
          )}
        </div>
      </section>

      {savedBenefits.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <Bookmark className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
          <h2 className="font-display mt-3 text-lg font-bold text-slate-900 dark:text-white">
            No saved benefits yet
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Tap the bookmark icon on any benefit card to build your personal shortlist.
          </p>
          <button
            type="button"
            onClick={onExploreBenefits}
            className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Discover Benefits
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedBenefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              benefit={benefit}
              eligibility={eligibilityMap.get(benefit.id)!}
              isSaved={true}
              application={applicationsMap.get(benefit.id)}
              onToggleSave={onToggleSave}
              onOpenDetail={onOpenBenefit}
            />
          ))}
        </div>
      )}
    </div>
  );
}
