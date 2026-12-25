import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Clock,
  FileCheck2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Benefit, BenefitApplication, QuizProgress } from '../types/benefits';
import { formatCurrency } from '../utils/eligibility';
import { ActivityEntry } from './ActivitiesView';
import { ApplicationsView } from './ApplicationsView';

interface ProgressViewProps {
  applications: BenefitApplication[];
  benefits: Benefit[];
  activities: ActivityEntry[];
  quizProgress: QuizProgress;
  readyDocsCount: number;
  totalDocsCount: number;
  eligibleCount: number;
  onOpenBenefit: (benefit: Benefit) => void;
  onWithdrawApplication: (applicationId: string) => void;
  onExploreBenefits: () => void;
  onOpenActivities: () => void;
  onOpenDocuments: () => void;
}

export function ProgressView({
  applications,
  benefits,
  activities,
  quizProgress,
  readyDocsCount,
  totalDocsCount,
  eligibleCount,
  onOpenBenefit,
  onWithdrawApplication,
  onExploreBenefits,
  onOpenActivities,
  onOpenDocuments,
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

  const bestQuizPct =
    quizProgress.totalQuestions > 0
      ? Math.round((quizProgress.bestScore / quizProgress.totalQuestions) * 100)
      : 0;
  const quizBadge =
    !quizProgress.completed
      ? 'Not Started'
      : bestQuizPct >= 80
        ? 'Benefits Champion'
        : bestQuizPct >= 50
          ? 'Aid Explorer'
          : 'Getting Started';

  const submittedCount = applications.filter((a) => a.status !== 'draft').length;
  const approvedCount = applications.filter((a) => a.status === 'approved').length;

  const learningMilestones = [
    {
      id: 'ms-quiz',
      title: 'Complete the Student Benefits Awareness Quiz',
      detail: quizProgress.completed
        ? `Completed (${quizProgress.attempts} ${quizProgress.attempts === 1 ? 'attempt' : 'attempts'}) · Best score ${quizProgress.bestScore}/${quizProgress.totalQuestions} (${bestQuizPct}%)`
        : 'Answer 8 multiple-choice questions to earn your awareness badge.',
      done: quizProgress.completed,
      ctaLabel: quizProgress.completed ? 'Retake Quiz' : 'Start Quiz',
      onAction: onOpenActivities,
    },
    {
      id: 'ms-docs',
      title: 'Prepare key verification documents',
      detail: `${readyDocsCount} of ${totalDocsCount} required documents marked ready in your vault.`,
      done: readyDocsCount >= Math.min(5, totalDocsCount),
      ctaLabel: 'Open Checklist',
      onAction: onOpenDocuments,
    },
    {
      id: 'ms-apply',
      title: 'Submit at least one student benefit application',
      detail:
        submittedCount > 0
          ? `${submittedCount} submitted ${submittedCount === 1 ? 'application' : 'applications'} tracked.`
          : 'Pick a matched benefit and send your first application packet.',
      done: submittedCount > 0,
      ctaLabel: 'Explore Benefits',
      onAction: onExploreBenefits,
    },
    {
      id: 'ms-approved',
      title: 'Earn your first approved student benefit',
      detail:
        approvedCount > 0
          ? `${approvedCount} approved · ${formatCurrency(approvedValue)} awarded.`
          : 'Track submitted applications until approved.',
      done: approvedCount > 0,
      ctaLabel: 'View Benefits',
      onAction: onExploreBenefits,
    },
  ];

  const completedMilestones = learningMilestones.filter((m) => m.done).length;
  const overallLearningPct = Math.round((completedMilestones / learningMilestones.length) * 100);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          Progress Tracking
        </span>
        <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Completed activities &amp; learning progress
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Monitor your quiz scores, completed learning milestones, document readiness, and benefit
          applications in one place.
        </p>
      </section>

      {/* Progress Overview Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            <span>Learning Progress</span>
          </div>
          <p className="font-display mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            {overallLearningPct}%
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${overallLearningPct}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {completedMilestones}/{learningMilestones.length} milestones done
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Award className="h-4 w-4" aria-hidden="true" />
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
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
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
            <FileCheck2 className="h-4 w-4" aria-hidden="true" />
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

      {/* Learning Milestones & Completed Activities */}
      <div className="grid gap-6 lg:grid-cols-5">
        <section
          aria-labelledby="learning-milestones-heading"
          className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-3 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                id="learning-milestones-heading"
                className="font-display text-base font-bold text-slate-900 dark:text-white"
              >
                Learning Milestones
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Complete each step to master your student benefits.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {quizBadge}
            </span>
          </div>

          <ul className="space-y-3">
            {learningMilestones.map((ms) => (
              <li
                key={ms.id}
                className={`flex flex-col gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                  ms.done
                    ? 'border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                    : 'border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/30'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {ms.done ? (
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {ms.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {ms.detail}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={ms.onAction}
                  className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 transition"
                >
                  <span>{ms.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Completed Activities Log */}
        <section
          aria-labelledby="completed-activities-heading"
          className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-2 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="completed-activities-heading"
              className="font-display text-base font-bold text-slate-900 dark:text-white"
            >
              Completed Activities
            </h2>
            <button
              type="button"
              onClick={onOpenActivities}
              className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Open Activities
            </button>
          </div>

          <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3.5 dark:border-indigo-900/50 dark:bg-indigo-950/25">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-indigo-800 dark:text-indigo-200">Benefits Awareness Quiz</span>
              <span className="text-indigo-700 dark:text-indigo-300">
                {quizProgress.completed ? `Best ${bestQuizPct}%` : 'Pending'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {quizProgress.completed
                ? `Last score: ${quizProgress.lastScore}/${quizProgress.totalQuestions} · Completed ${quizProgress.lastCompletedAt ?? 'recently'}`
                : 'Complete the quiz on the Activities page to record your score here.'}
            </p>
          </div>

          <ol className="space-y-2.5">
            {activities.slice(0, 5).map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {item.timestamp}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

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
