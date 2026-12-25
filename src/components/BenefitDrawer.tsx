import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  ListChecks,
  Send,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import { CATEGORY_META, getDocumentGuide, PILLAR_META } from '../data/benefits';
import {
  Benefit,
  BenefitApplication,
  EligibilityResult,
  StudentProfile,
} from '../types/benefits';
import { CategoryIcon } from './CategoryIcon';
import { PILLAR_ICONS } from './StudentBenefitsSection';

interface BenefitDrawerProps {
  benefit: Benefit | null;
  eligibility: EligibilityResult | null;
  profile: StudentProfile;
  isSaved: boolean;
  existingApplication?: BenefitApplication;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onSubmitApplication: (
    benefit: Benefit,
    completedDocuments: string[],
    note: string,
    asDraft: boolean
  ) => void;
}

export function BenefitDrawer({
  benefit,
  eligibility,
  profile,
  isSaved,
  existingApplication,
  onClose,
  onToggleSave,
  onSubmitApplication,
}: BenefitDrawerProps) {
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!benefit) return;
    setShowApplyForm(false);
    setCheckedDocs(
      existingApplication?.completedDocuments ?? [benefit.requiredDocuments[0]].filter(Boolean)
    );
    setNote(existingApplication?.applicantNote ?? '');
  }, [benefit, existingApplication]);

  useEffect(() => {
    if (!benefit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [benefit, onClose]);

  if (!benefit || !eligibility) return null;

  const categoryMeta = CATEGORY_META[benefit.category];
  const pillarMeta = PILLAR_META[benefit.pillar];
  const PillarIcon = PILLAR_ICONS[benefit.pillar];

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const handleSubmit = (asDraft: boolean) => {
    onSubmitApplication(benefit, checkedDocs, note.trim(), asDraft);
    setShowApplyForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:justify-end bg-slate-950/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-benefit-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] sm:max-h-screen sm:h-full w-full sm:max-w-xl flex-col overflow-hidden rounded-t-3xl sm:rounded-none sm:rounded-l-3xl bg-white shadow-2xl dark:bg-slate-900">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${pillarMeta.badgeClass}`}
            >
              <PillarIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pillarMeta.shortLabel}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${categoryMeta.badgeClass}`}
            >
              <CategoryIcon category={benefit.category} className="h-3.5 w-3.5" />
              <span>{categoryMeta.label}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(benefit.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save benefit'}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                isSaved
                  ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close benefit details"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-6">
          <div>
            <h2
              id="drawer-benefit-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              {benefit.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
              Provided by {benefit.provider}
            </p>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Value
              </span>
              <span className="font-display mt-0.5 block text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {benefit.valueLabel}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Deadline
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                {benefit.deadline}
              </span>
            </div>
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Turnaround
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                <Clock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {benefit.processingTime}
              </span>
            </div>
          </div>

          {/* Purpose */}
          <section
            aria-labelledby="benefit-purpose-heading"
            className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                <Target className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3
                id="benefit-purpose-heading"
                className="font-display text-sm font-bold text-slate-900 dark:text-white"
              >
                Purpose
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {benefit.fullDescription}
            </p>
            {benefit.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {benefit.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* Eligibility Requirements & Match Breakdown */}
          <section
            aria-labelledby="benefit-eligibility-heading"
            className="rounded-2xl border border-slate-200/90 p-4 dark:border-slate-800"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3
                  id="benefit-eligibility-heading"
                  className="font-display text-sm font-bold text-slate-900 dark:text-white"
                >
                  Eligibility Requirements
                </h3>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  eligibility.status === 'eligible'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : eligibility.status === 'likely'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {eligibility.score}% Profile Match
              </span>
            </div>

            <ul className="mt-3 space-y-1.5 border-b border-slate-100 pb-3 dark:border-slate-800">
              {benefit.eligibilityCriteriaLabels.map((criterion) => (
                <li
                  key={criterion}
                  className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                  <span>{criterion}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                Your Check ({profile.name.split(' ')[0]})
              </p>
              <ul className="mt-2 space-y-1.5">
                {eligibility.metCriteria.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
                {eligibility.unmetCriteria.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-amber-700 dark:text-amber-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Application Form or Procedure */}
          {!showApplyForm ? (
            <section
              aria-labelledby="benefit-procedure-heading"
              className="rounded-2xl border border-slate-200/90 p-4 dark:border-slate-800 space-y-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-950/70 dark:text-violet-400">
                  <ListChecks className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3
                  id="benefit-procedure-heading"
                  className="font-display text-sm font-bold text-slate-900 dark:text-white"
                >
                  Application Procedure
                </h3>
              </div>

              <ol className="space-y-2.5">
                {benefit.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                      {index + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                <h4 className="font-display text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Required Documents ({benefit.requiredDocuments.length})
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {benefit.requiredDocuments.map((doc) => {
                    const guide = getDocumentGuide(doc);
                    return (
                      <li
                        key={doc}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/70 px-3 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200"
                      >
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                        <div className="min-w-0">
                          <span className="block font-semibold text-slate-900 dark:text-white">
                            {doc}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {guide.description}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          ) : (
            <section className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-900/60 dark:bg-blue-950/20 space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Quick Application Packet
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  Pre-filled from {profile.name}&apos;s profile ({profile.major}, {profile.year}).
                </p>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Confirm Ready Documents ({checkedDocs.length}/{benefit.requiredDocuments.length})
                </span>
                <div className="mt-2 space-y-2">
                  {benefit.requiredDocuments.map((doc) => {
                    const checked = checkedDocs.includes(doc);
                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() => toggleDoc(doc)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                          checked
                            ? 'border-emerald-300 bg-white text-slate-900 dark:border-emerald-800 dark:bg-slate-900 dark:text-white'
                            : 'border-slate-200 bg-white/70 text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span>{doc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="application-note"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  Optional Note to Reviewer
                </label>
                <textarea
                  id="application-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share any context (e.g. Spring lease renewal attached, updated FAFSA submitted)..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </section>
          )}
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-slate-100 bg-white px-5 py-4 pb-safe dark:border-slate-800 dark:bg-slate-900">
          {!showApplyForm ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowApplyForm(true)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition"
              >
                <Send className="h-4 w-4" />
                <span>
                  {existingApplication
                    ? existingApplication.status === 'draft'
                      ? 'Continue Draft Application'
                      : 'Update Application Packet'
                    : 'Start Application'}
                </span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSubmit(true)}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Save as Draft
              </button>
              <button
                type="button"
                onClick={() => handleSubmit(false)}
                className="flex-[1.4] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Send className="h-4 w-4" />
                <span>Submit Application</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
