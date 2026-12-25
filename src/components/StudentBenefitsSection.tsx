import { ArrowRight, Award, BookOpenCheck, CheckCircle2, HandCoins, LucideIcon } from 'lucide-react';
import { PILLAR_META, PILLAR_ORDER } from '../data/benefits';
import { Benefit, BenefitPillar, EligibilityResult } from '../types/benefits';
import { formatCurrency } from '../utils/eligibility';

export const PILLAR_ICONS: Record<BenefitPillar, LucideIcon> = {
  scholarships: Award,
  'financial-assistance': HandCoins,
  'educational-support': BookOpenCheck,
};

interface StudentBenefitsSectionProps {
  benefits: Benefit[];
  eligibilityMap: Map<string, EligibilityResult>;
  selectedPillar?: 'all' | BenefitPillar;
  onSelectPillar: (pillar: BenefitPillar) => void;
}

export function StudentBenefitsSection({
  benefits,
  eligibilityMap,
  selectedPillar,
  onSelectPillar,
}: StudentBenefitsSectionProps) {
  return (
    <section aria-labelledby="student-benefits-heading" className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
            <Award className="h-3.5 w-3.5" />
            Student Benefits
          </span>
          <h2
            id="student-benefits-heading"
            className="font-display mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
          >
            Scholarships, Financial Assistance &amp; Educational Support
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Explore funding awards, day-to-day cost relief, and academic resources available to you.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PILLAR_ORDER.map((pillar) => {
          const meta = PILLAR_META[pillar];
          const Icon = PILLAR_ICONS[pillar];
          const pillarBenefits = benefits.filter((b) => b.pillar === pillar);
          const eligibleBenefits = pillarBenefits.filter(
            (b) => eligibilityMap.get(b.id)?.status === 'eligible'
          );
          const matchedValue = eligibleBenefits.reduce((sum, b) => sum + b.estimatedValue, 0);
          const isSelected = selectedPillar === pillar;

          return (
            <article
              key={pillar}
              className={`flex flex-col justify-between rounded-3xl border bg-white p-5 shadow-xs transition dark:bg-slate-900 ${
                isSelected
                  ? 'border-blue-500 ring-2 ring-blue-500/20 dark:border-blue-500'
                  : 'border-slate-200/90 hover:border-blue-300 dark:border-slate-800 dark:hover:border-blue-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${meta.iconClass}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${meta.badgeClass}`}
                  >
                    {pillarBenefits.length} programs
                  </span>
                </div>

                <h3 className="font-display mt-3.5 text-lg font-bold text-slate-900 dark:text-white">
                  {meta.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {meta.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {meta.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${meta.accentClass}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">
                    <strong className="text-slate-900 dark:text-white">
                      {eligibleBenefits.length}
                    </strong>{' '}
                    matched
                  </span>
                  <span className={`font-semibold ${meta.accentClass}`}>
                    {formatCurrency(matchedValue)} available
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPillar(pillar)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:bg-blue-950/50"
                >
                  <span>{isSelected ? `Viewing ${meta.shortLabel}` : meta.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
