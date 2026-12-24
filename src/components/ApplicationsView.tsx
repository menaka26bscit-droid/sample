import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  Search,
  Trash2,
} from 'lucide-react';
import { CATEGORY_META } from '../data/benefits';
import { ApplicationStatus, Benefit, BenefitApplication } from '../types/benefits';
import { CategoryIcon } from './CategoryIcon';

interface ApplicationsViewProps {
  applications: BenefitApplication[];
  benefits: Benefit[];
  onOpenBenefit: (benefit: Benefit) => void;
  onWithdrawApplication: (applicationId: string) => void;
  onExploreBenefits: () => void;
}

const STATUS_META: Record<
  ApplicationStatus,
  { label: string; badgeClass: string; stepIndex: number }
> = {
  draft: {
    label: 'Draft',
    badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    stepIndex: 0,
  },
  submitted: {
    label: 'Submitted',
    badgeClass: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
    stepIndex: 1,
  },
  'under-review': {
    label: 'Under Review',
    badgeClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
    stepIndex: 2,
  },
  'action-needed': {
    label: 'Action Needed',
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    stepIndex: 1,
  },
  approved: {
    label: 'Approved',
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    stepIndex: 3,
  },
};

const STEPS = ['Drafted', 'Submitted', 'In Review', 'Approved'];

export function ApplicationsView({
  applications,
  benefits,
  onOpenBenefit,
  onWithdrawApplication,
  onExploreBenefits,
}: ApplicationsViewProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | ApplicationStatus>('all');

  const benefitMap = new Map(benefits.map((b) => [b.id, b]));
  const filtered = applications.filter((app) =>
    filterStatus === 'all' ? true : app.status === filterStatus
  );

  const counts = {
    all: applications.length,
    approved: applications.filter((a) => a.status === 'approved').length,
    'action-needed': applications.filter((a) => a.status === 'action-needed').length,
    'under-review': applications.filter((a) => a.status === 'under-review').length,
    submitted: applications.filter((a) => a.status === 'submitted').length,
    draft: applications.filter((a) => a.status === 'draft').length,
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
              <ClipboardList className="h-3.5 w-3.5" />
              Application Tracker
            </span>
            <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Track your benefit requests
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Monitor review progress, complete pending document checks, or resume saved drafts.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
              <span className="font-display block text-xl font-bold text-slate-900 dark:text-white">
                {counts.all}
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Total
              </span>
            </div>
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 dark:border-amber-900/50 dark:bg-amber-950/30">
              <span className="font-display block text-xl font-bold text-amber-700 dark:text-amber-300">
                {counts['action-needed']}
              </span>
              <span className="text-[11px] font-medium text-amber-700/80 dark:text-amber-300/80">
                Action
              </span>
            </div>
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
              <span className="font-display block text-xl font-bold text-emerald-700 dark:text-emerald-300">
                {counts.approved}
              </span>
              <span className="text-[11px] font-medium text-emerald-700/80 dark:text-emerald-300/80">
                Approved
              </span>
            </div>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="mt-5 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              { id: 'all', label: `All (${counts.all})` },
              { id: 'action-needed', label: `Action Needed (${counts['action-needed']})` },
              { id: 'under-review', label: `Under Review (${counts['under-review']})` },
              { id: 'submitted', label: `Submitted (${counts.submitted})` },
              { id: 'draft', label: `Drafts (${counts.draft})` },
              { id: 'approved', label: `Approved (${counts.approved})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filterStatus === tab.id
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <Search className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
          <h2 className="font-display mt-3 text-lg font-bold text-slate-900 dark:text-white">
            No applications in this view
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Explore student grants, housing stipends, and perks to start a new request.
          </p>
          <button
            type="button"
            onClick={onExploreBenefits}
            className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Benefits
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => {
            const benefit = benefitMap.get(app.benefitId);
            if (!benefit) return null;
            const statusMeta = STATUS_META[app.status];
            const catMeta = CATEGORY_META[benefit.category];
            const docRatio = `${app.completedDocuments.length}/${benefit.requiredDocuments.length}`;

            return (
              <article
                key={app.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${catMeta.badgeClass}`}
                      >
                        <CategoryIcon category={benefit.category} className="h-3.5 w-3.5" />
                        {catMeta.shortLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}
                      >
                        {app.status === 'action-needed' && <AlertTriangle className="h-3.5 w-3.5" />}
                        {app.status === 'approved' && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {statusMeta.label}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {app.referenceCode}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {benefit.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {benefit.provider} · Value: <strong className="text-slate-700 dark:text-slate-200">{benefit.valueLabel}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start">
                    <button
                      type="button"
                      onClick={() => onOpenBenefit(benefit)}
                      className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition"
                    >
                      {app.status === 'action-needed'
                        ? 'Resolve Now'
                        : app.status === 'draft'
                          ? 'Resume Draft'
                          : 'View Packet'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onWithdrawApplication(app.id)}
                      aria-label={`Withdraw application for ${benefit.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:hover:border-rose-900 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {STEPS.map((step, index) => {
                    const reached = index <= statusMeta.stepIndex;
                    return (
                      <div key={step} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            reached
                              ? app.status === 'action-needed' && index === statusMeta.stepIndex
                                ? 'bg-amber-500'
                                : app.status === 'approved'
                                  ? 'bg-emerald-500'
                                  : 'bg-blue-600'
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                        <span
                          className={`block text-[11px] font-medium ${
                            reached
                              ? 'text-slate-800 dark:text-slate-200'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Metadata Footer */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-1">
                      <FileCheck2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                      Documents ready: {docRatio}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Updated {app.updatedAt}
                    </span>
                  </div>
                  {app.applicantNote && (
                    <span className="italic text-slate-600 dark:text-slate-300">
                      &ldquo;{app.applicantNote}&rdquo;
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
