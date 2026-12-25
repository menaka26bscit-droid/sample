import { Bookmark, BookOpenCheck, CheckCircle2 } from 'lucide-react';
import {
  Benefit,
  BenefitApplication,
  EligibilityResult,
  GuideArticle,
} from '../types/benefits';
import { formatCurrency } from '../utils/eligibility';
import { BenefitCard } from './BenefitCard';

interface SavedViewProps {
  savedBenefits: Benefit[];
  savedGuides: GuideArticle[];
  eligibilityMap: Map<string, EligibilityResult>;
  applicationsMap: Map<string, BenefitApplication>;
  onToggleSave: (id: string) => void;
  onToggleSaveGuide: (id: string) => void;
  onOpenBenefit: (benefit: Benefit) => void;
  onExploreBenefits: () => void;
  onExploreGuides: () => void;
}

export function SavedView({
  savedBenefits,
  savedGuides,
  eligibilityMap,
  applicationsMap,
  onToggleSave,
  onToggleSaveGuide,
  onOpenBenefit,
  onExploreBenefits,
  onExploreGuides,
}: SavedViewProps) {
  const savedTotal = savedBenefits.reduce((sum, b) => sum + b.estimatedValue, 0);
  const totalBookmarked = savedBenefits.length + savedGuides.length;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              <Bookmark className="h-3.5 w-3.5" />
              Saved Shortlist ({totalBookmarked})
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Your bookmarked benefits &amp; guides
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Keep track of grants, stipends, perks, and important information you saved for quick
              access.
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

      {/* Bookmarked Benefits */}
      <section aria-labelledby="saved-benefits-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="saved-benefits-heading"
            className="font-display text-lg font-bold text-slate-900 dark:text-white"
          >
            Bookmarked Benefits ({savedBenefits.length})
          </h2>
          <button
            type="button"
            onClick={onExploreBenefits}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Browse more benefits
          </button>
        </div>

        {savedBenefits.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
            <Bookmark className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
            <h3 className="font-display mt-3 text-lg font-bold text-slate-900 dark:text-white">
              No saved benefits yet
            </h3>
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
      </section>

      {/* Bookmarked Guides & Important Information */}
      <section aria-labelledby="saved-guides-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="saved-guides-heading"
            className="font-display text-lg font-bold text-slate-900 dark:text-white"
          >
            Saved Important Information ({savedGuides.length})
          </h2>
          <button
            type="button"
            onClick={onExploreGuides}
            className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            Browse playbooks &amp; guides
          </button>
        </div>

        {savedGuides.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
            <BookOpenCheck className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
            <p className="mt-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100">
              No saved guides or tips yet
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Bookmark any playbook guide in the Guides section to keep important tips handy here.
            </p>
            <button
              type="button"
              onClick={onExploreGuides}
              className="mt-4 inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Open Guides
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {savedGuides.map((guide) => (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                      {guide.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSaveGuide(guide.id)}
                      aria-label={`Remove ${guide.title} from bookmarks`}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-blue-600 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-400"
                    >
                      <Bookmark className="h-3.5 w-3.5 fill-current" />
                    </button>
                  </div>

                  <h3 className="font-display mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {guide.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {guide.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
