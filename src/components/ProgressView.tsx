import { Award, CheckCircle2, FileCheck2, TrendingUp } from 'lucide-react';
import { Benefit, BenefitApplication } from '../types/benefits';
import { formatCurrency } from '../utils/eligibility';
import { ApplicationsView } from './ApplicationsView';

interface ProgressViewProps {
  applications: BenefitApplication[];
  benefits: Benefit[];
  readyDocsCount: number;
  totalDocsCount: number;
  eligibleCount: number;
  onOpenBenefit: (benefit: Benefit) => void;
  onWithdrawApplication: (applicationId: string) => void;
  onExploreBenefits: () => void;
}

export function ProgressView({
  applications,
  benefits,
  readyDocsCount,
  totalDocsCount,
  eligibleCount,
  onOpenBenefit,
  onWithdrawApplication,
  onExploreBenefits,
}: ProgressViewProps) {
  const benefitMap = new Map(benefits.map((b) => [b.id, b]));

  const approvedValue = applications
    .filter((a) => a.status === 'approved')
    .reduce((sum, a) => sum + (benefitMap.get(a.benefitId)?.estimatedValue ?? 0), 0);

  const inProgressValue = applications
    .filter((a) => a.status !== 'approved' && a.status !== 'draft')
    .reduce((sum, a) => sum + (benefitMap.get(a.benefitId)?.estimatedValue ?? 0), 0);

  const docsPct = totalDocsCount > 0 ? Math.round((readyDocsCount / totalDocsCount) * 100) : 0;
  const applyPct =
    eligibleCount > 0 ? Math.min(100, Math.round((applications.length / eligibleCount) * 100)) : 0;

  return (
    <div className="space-y-6">
      {/* Progress Overview Cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Award className="h-4 w-4" />
            <span>Approved Benefits Value</span>
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {formatCurrency(approvedValue)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {formatCurrency(inProgressValue)} currently under review
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
            <TrendingUp className="h-4 w-4" />
            <span>Matched Coverage</span>
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {applyPct}%
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${applyPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-violet-700 dark:text-violet-400">
            <FileCheck2 className="h-4 w-4" />
            <span>Document Readiness</span>
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {docsPct}%
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-violet-600 transition-all"
              style={{ width: `${docsPct}%` }}
            />
          </div>
          <p className="mt-1.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            {readyDocsCount}/{totalDocsCount} documents verified
          </p>
        </div>
      </section>

      {/* Detailed Application Stepper Tracker */}
      <ApplicationsView
        applications={applications}
        benefits={benefits}
        onOpenBenefit={onOpenBenefit}
        onWithdrawApplication={onWithdrawApplication}
        onExploreBenefits={onExploreBenefits}
      />
    </div>
  );
}
