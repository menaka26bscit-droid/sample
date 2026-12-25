import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Filter,
  Search,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react';
import { CATEGORY_META, PILLAR_META, PILLAR_ORDER } from '../data/benefits';
import {
  Benefit,
  BenefitApplication,
  BenefitCategory,
  BenefitPillar,
  EligibilityResult,
  StudentProfile,
} from '../types/benefits';
import { formatCurrency, formatEnrollment, formatHousing } from '../utils/eligibility';
import { BenefitCard } from './BenefitCard';
import { CategoryIcon } from './CategoryIcon';
import { PILLAR_ICONS, StudentBenefitsSection } from './StudentBenefitsSection';

export type SortOption = 'match' | 'value' | 'deadline';

interface DiscoverViewProps {
  profile: StudentProfile;
  benefits: Benefit[];
  eligibilityMap: Map<string, EligibilityResult>;
  applicationsMap: Map<string, BenefitApplication>;
  savedIds: string[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: 'all' | BenefitCategory;
  onSelectCategory: (cat: 'all' | BenefitCategory) => void;
  selectedPillar: 'all' | BenefitPillar;
  onSelectPillar: (pillar: 'all' | BenefitPillar) => void;
  onlyEligible: boolean;
  onToggleOnlyEligible: () => void;
  sortBy: SortOption;
  onChangeSort: (sort: SortOption) => void;
  onToggleSave: (id: string) => void;
  onOpenBenefit: (benefit: Benefit) => void;
  onOpenEligibility: () => void;
  onOpenApplications: () => void;
}

const CATEGORIES: ('all' | BenefitCategory)[] = [
  'all',
  'tuition',
  'housing',
  'tech',
  'transit',
  'health',
  'books',
];

export function DiscoverView({
  profile,
  benefits,
  eligibilityMap,
  applicationsMap,
  savedIds,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  selectedPillar,
  onSelectPillar,
  onlyEligible,
  onToggleOnlyEligible,
  sortBy,
  onChangeSort,
  onToggleSave,
  onOpenBenefit,
  onOpenEligibility,
  onOpenApplications,
}: DiscoverViewProps) {
  const eligibleBenefits = benefits.filter(
    (b) => eligibilityMap.get(b.id)?.status === 'eligible'
  );
  const potentialTotal = eligibleBenefits.reduce((sum, b) => sum + b.estimatedValue, 0);
  const urgentCount = benefits.filter(
    (b) => typeof b.daysUntilDeadline === 'number' && b.daysUntilDeadline <= 14
  ).length;
  const activeAppsCount = applicationsMap.size;

  const matchesSearch = (b: Benefit) => {
    if (!searchQuery.trim()) return true;
    const tokens = searchQuery.toLowerCase().trim().split(/\s+/);
    const hay = [
      b.title,
      b.provider,
      b.shortDescription,
      b.fullDescription,
      PILLAR_META[b.pillar].label,
      CATEGORY_META[b.category].label,
      ...b.tags,
      ...b.requiredDocuments,
      ...b.steps,
      ...b.eligibilityCriteriaLabels,
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => hay.includes(token));
  };

  const baseForCategories = benefits.filter((b) => {
    if (selectedPillar !== 'all' && b.pillar !== selectedPillar) return false;
    if (onlyEligible && eligibilityMap.get(b.id)?.status !== 'eligible') return false;
    return matchesSearch(b);
  });

  const baseForPillars = benefits.filter((b) => {
    if (selectedCategory !== 'all' && b.category !== selectedCategory) return false;
    if (onlyEligible && eligibilityMap.get(b.id)?.status !== 'eligible') return false;
    return matchesSearch(b);
  });

  const getCategoryCount = (cat: 'all' | BenefitCategory) =>
    cat === 'all'
      ? baseForCategories.length
      : baseForCategories.filter((b) => b.category === cat).length;

  const getPillarCount = (pillar: 'all' | BenefitPillar) =>
    pillar === 'all'
      ? baseForPillars.length
      : baseForPillars.filter((b) => b.pillar === pillar).length;

  const filtered = baseForCategories
    .filter((b) => selectedCategory === 'all' || b.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'value') return b.estimatedValue - a.estimatedValue;
      if (sortBy === 'deadline') {
        const da = a.daysUntilDeadline ?? 999;
        const db = b.daysUntilDeadline ?? 999;
        return da - db;
      }
      const sa = eligibilityMap.get(a.id)?.score ?? 0;
      const sb = eligibilityMap.get(b.id)?.score ?? 0;
      if (sb !== sa) return sb - sa;
      return b.estimatedValue - a.estimatedValue;
    });

  return (
    <div className="space-y-6">
      {/* Hero Summary Card */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/8 blur-3xl dark:bg-blue-500/15" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200/70 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {profile.year} · {profile.major} · {formatEnrollment(profile.enrollment)} ·{' '}
                {formatHousing(profile.housing)}
              </span>
            </div>

            <h1 className="font-display mt-3.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Welcome back, {profile.name.split(' ')[0]}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              You currently match <strong className="text-slate-900 dark:text-white">{eligibleBenefits.length}</strong> student
              benefits worth up to{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">
                {formatCurrency(potentialTotal)}
              </strong>{' '}
              this academic cycle.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onOpenEligibility}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition"
              >
                <span>Refine Eligibility</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenApplications}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition"
              >
                <span>Track {activeAppsCount} Applications</span>
              </button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:w-[390px] shrink-0">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <Wallet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="font-display mt-2 block text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {formatCurrency(potentialTotal)}
              </span>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Matched Aid
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="font-display mt-2 block text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {eligibleBenefits.length}/{benefits.length}
              </span>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Eligible Now
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <CalendarClock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="font-display mt-2 block text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {urgentCount}
              </span>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Due Soon
              </span>
            </div>
          </div>
        </div>
      </section>

      <StudentBenefitsSection
        benefits={benefits}
        eligibilityMap={eligibilityMap}
        selectedPillar={selectedPillar}
        onSelectPillar={(pillar) =>
          onSelectPillar(selectedPillar === pillar ? 'all' : pillar)
        }
      />

      {/* Search + Filter Controls */}
      <section className="space-y-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Keyword Search Input (visible on all screen sizes) */}
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search keywords (e.g. scholarship, rent, laptop, tutoring)..."
              aria-label="Search benefits by keyword"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:ml-auto">
            <button
              type="button"
              onClick={onToggleOnlyEligible}
              aria-pressed={onlyEligible}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                onlyEligible
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              <span>Eligible Only</span>
            </button>

            <div className="flex items-center gap-1.5">
              <label htmlFor="sort-benefits" className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Sort:
              </label>
              <select
                id="sort-benefits"
                value={sortBy}
                onChange={(e) => onChangeSort(e.target.value as SortOption)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="match">Best Match</option>
                <option value="value">Highest Value</option>
                <option value="deadline">Deadline Soonest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quick Keyword Suggestions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 mr-1">
            Popular:
          </span>
          {['Scholarship', 'Housing', 'Laptop', 'Transit', 'Wellness', 'Tutoring', 'Rolling'].map(
            (keyword) => {
              const isSelected = searchQuery.trim().toLowerCase() === keyword.toLowerCase();
              return (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => onSearchChange(isSelected ? '' : keyword)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700'
                  }`}
                >
                  {keyword}
                </button>
              );
            }
          )}
        </div>

        {/* Pillar Pills */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Filter by Pillar
          </span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Filter benefits by pillar">
            {(['all', ...PILLAR_ORDER] as ('all' | BenefitPillar)[]).map((pillar) => {
              const isActive = selectedPillar === pillar;
              const Icon = pillar === 'all' ? null : PILLAR_ICONS[pillar];
              const count = getPillarCount(pillar);
              return (
                <button
                  key={pillar}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectPillar(pillar)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition ${
                    isActive
                      ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-white dark:bg-white dark:text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{pillar === 'all' ? 'All Pillars' : PILLAR_META[pillar].label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-900'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Filter by Category
          </span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Filter benefits by category">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectCategory(cat)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition ${
                    isActive
                      ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {cat !== 'all' && <CategoryIcon category={cat} className="h-3.5 w-3.5" />}
                  <span>{cat === 'all' ? 'All Categories' : CATEGORY_META[cat].label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? 'bg-white/25 text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {(selectedCategory !== 'all' || selectedPillar !== 'all' || searchQuery.trim()) && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200/80 bg-blue-50/60 px-4 py-2.5 text-xs dark:border-blue-900/60 dark:bg-blue-950/30">
          <span className="font-medium text-slate-700 dark:text-slate-200">
            Found <strong>{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'benefit' : 'benefits'}
            {searchQuery.trim() && (
              <>
                {' '}
                matching &ldquo;<strong>{searchQuery.trim()}</strong>&rdquo;
              </>
            )}
            {selectedPillar !== 'all' && (
              <>
                {' '}
                in <strong>{PILLAR_META[selectedPillar].label}</strong>
              </>
            )}
            {selectedCategory !== 'all' && (
              <>
                {' '}
                · <strong>{CATEGORY_META[selectedCategory].label}</strong>
              </>
            )}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="font-semibold text-blue-700 hover:underline dark:text-blue-300"
              >
                Clear search
              </button>
            )}
            {selectedPillar !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectPillar('all')}
                className="font-semibold text-blue-700 hover:underline dark:text-blue-300"
              >
                Clear pillar
              </button>
            )}
            {selectedCategory !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="font-semibold text-blue-700 hover:underline dark:text-blue-300"
              >
                Clear category
              </button>
            )}
          </div>
        </div>
      )}

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <Search className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
          <h2 className="font-display mt-3 text-lg font-bold text-slate-900 dark:text-white">
            No matching benefits found
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search query or turning off the &ldquo;Eligible Only&rdquo; filter.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onSelectCategory('all');
              onSelectPillar('all');
              if (onlyEligible) onToggleOnlyEligible();
            }}
            className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((benefit) => {
            const elig = eligibilityMap.get(benefit.id)!;
            return (
              <BenefitCard
                key={benefit.id}
                benefit={benefit}
                eligibility={elig}
                isSaved={savedIds.includes(benefit.id)}
                application={applicationsMap.get(benefit.id)}
                onToggleSave={onToggleSave}
                onOpenDetail={onOpenBenefit}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
