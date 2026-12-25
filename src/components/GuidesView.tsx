import { useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  HelpCircle,
  ListChecks,
  Mail,
  MessageSquareHeart,
  Phone,
  Search,
  Send,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  getDocumentGuide,
  GUIDE_ARTICLES,
  PILLAR_META,
  PILLAR_ORDER,
} from '../data/benefits';
import { Benefit, BenefitPillar } from '../types/benefits';

interface GuidesViewProps {
  benefits: Benefit[];
  savedGuideIds: string[];
  onToggleSaveGuide: (id: string) => void;
  onOpenBenefit: (benefit: Benefit) => void;
}

export function GuidesView({
  benefits,
  savedGuideIds,
  onToggleSaveGuide,
  onOpenBenefit,
}: GuidesViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [selectedPillar, setSelectedPillar] = useState<'all' | BenefitPillar>('all');
  const [guidanceQuery, setGuidanceQuery] = useState('');
  const [openBenefitId, setOpenBenefitId] = useState<string>(benefits[0]?.id ?? '');
  const [questionText, setQuestionText] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState(false);

  const filteredBenefits = benefits.filter((b) => {
    if (selectedPillar !== 'all' && b.pillar !== selectedPillar) return false;
    if (guidanceQuery.trim()) {
      const q = guidanceQuery.toLowerCase();
      const hay = `${b.title} ${b.provider} ${PILLAR_META[b.pillar].label} ${b.steps.join(' ')} ${b.requiredDocuments.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const handleAskAdvisor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setSubmittedMsg(true);
    setQuestionText('');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
          <BookOpenCheck className="h-3.5 w-3.5" />
          Student Playbooks &amp; Campus Support
        </span>
        <h1 className="font-display mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Navigate financial aid with clarity
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Step-by-step playbooks for maximizing non-loan support, preparing verification PDFs, and
          connecting directly with campus basic-needs advisors.
        </p>
      </section>

      {/* Playbook Guides */}
      <section className="grid gap-5 md:grid-cols-3">
        {GUIDE_ARTICLES.map((guide) => {
          const isSaved = savedGuideIds.includes(guide.id);
          return (
          <article
            key={guide.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  {guide.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">{guide.readTime}</span>
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Remove ${guide.title} from bookmarks` : `Bookmark ${guide.title}`}
                    onClick={() => onToggleSaveGuide(guide.id)}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                      isSaved
                        ? 'border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-400'
                        : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>

              <h2 className="font-display mt-3 text-lg font-bold text-slate-900 dark:text-white">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {guide.summary}
              </p>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                {guide.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
          );
        })}
      </section>

      {/* Step-by-Step Application Guidance for Each Benefit */}
      <section
        aria-labelledby="application-guidance-heading"
        className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-5"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
              <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
              Step-by-Step Application Guidance
            </span>
            <h2
              id="application-guidance-heading"
              className="font-display mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              How to apply for each student benefit
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Expand any program below to follow its numbered application steps, review required
              documents, and jump straight to the application packet.
            </p>
          </div>

          <div className="relative sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={guidanceQuery}
              onChange={(e) => setGuidanceQuery(e.target.value)}
              placeholder="Search benefit or step..."
              aria-label="Search application guidance"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Pillar Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {(['all', ...PILLAR_ORDER] as ('all' | BenefitPillar)[]).map((pillar) => {
            const isActive = selectedPillar === pillar;
            return (
              <button
                key={pillar}
                type="button"
                onClick={() => setSelectedPillar(pillar)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {pillar === 'all'
                  ? `All Programs (${benefits.length})`
                  : `${PILLAR_META[pillar].label} (${benefits.filter((b) => b.pillar === pillar).length})`}
              </button>
            );
          })}
        </div>

        {filteredBenefits.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center dark:border-slate-700 dark:bg-slate-800/30">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              No benefits match your search or filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedPillar('all');
                setGuidanceQuery('');
              }}
              className="mt-3 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredBenefits.map((benefit) => {
              const isOpen = openBenefitId === benefit.id;
              const pillarMeta = PILLAR_META[benefit.pillar];

              return (
                <article
                  key={benefit.id}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? 'border-blue-300 bg-white shadow-xs dark:border-blue-800 dark:bg-slate-900'
                      : 'border-slate-200/90 bg-slate-50/50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/30'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenBenefitId(isOpen ? '' : benefit.id)}
                    className="flex w-full flex-col gap-2 px-4 py-3.5 text-left sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${pillarMeta.badgeClass}`}
                        >
                          {pillarMeta.shortLabel}
                        </span>
                        <span className="text-xs font-semibold text-slate-900 dark:text-white">
                          {benefit.valueLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {benefit.deadline === 'Rolling' ? 'Rolling' : `Due ${benefit.deadline}`}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {benefit.processingTime}
                        </span>
                      </div>
                      <h3 className="font-display mt-1.5 text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {benefit.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {benefit.provider} · {benefit.steps.length} steps ·{' '}
                        {benefit.requiredDocuments.length} required{' '}
                        {benefit.requiredDocuments.length === 1 ? 'document' : 'documents'}
                      </p>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 px-4 py-4 sm:px-5 dark:border-slate-800 space-y-4">
                      <div className="grid gap-5 lg:grid-cols-2">
                        {/* Numbered Steps */}
                        <div>
                          <h4 className="font-display text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            Application Steps
                          </h4>
                          <ol className="mt-2.5 space-y-2.5">
                            {benefit.steps.map((step, index) => (
                              <li
                                key={step}
                                className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200"
                              >
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                                  {index + 1}
                                </span>
                                <span className="pt-0.5 leading-relaxed">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Required Documents */}
                        <div>
                          <h4 className="font-display text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            Documents Needed
                          </h4>
                          <ul className="mt-2.5 space-y-2">
                            {benefit.requiredDocuments.map((doc) => {
                              const guide = getDocumentGuide(doc);
                              return (
                                <li
                                  key={doc}
                                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-800/40"
                                >
                                  <FileText
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <span className="font-semibold text-slate-900 dark:text-white">
                                      {doc}
                                    </span>
                                    <span className="mt-0.5 block text-slate-500 dark:text-slate-400">
                                      {guide.formatHint}
                                    </span>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Typical turnaround:{' '}
                          <strong className="text-slate-700 dark:text-slate-200">
                            {benefit.processingTime}
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenBenefit(benefit)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition"
                        >
                          <span>Open Details &amp; Apply</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* FAQ + Advisor Contact */}
      <div className="grid gap-6 lg:grid-cols-5">
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-3.5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-3 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Campus Advisor Quick Desk */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-2 space-y-5">
          <div className="flex items-center gap-2">
            <MessageSquareHeart className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Campus Benefits Desk
            </h2>
          </div>

          <div className="space-y-2.5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>benefits-help@university.edu</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>(555) 234-8910 · Mon–Fri, 8:30 AM – 5:00 PM</span>
            </div>
          </div>

          {submittedMsg ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              <p className="font-semibold">Message queued for a campus advisor</p>
              <p className="mt-1 text-xs">
                Typical response time is within 1 business day. Check your student email for a
                follow-up.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedMsg(false)}
                className="mt-3 text-xs font-semibold underline"
              >
                Send another question
              </button>
            </div>
          ) : (
            <form onSubmit={handleAskAdvisor} className="space-y-3">
              <label
                htmlFor="advisor-question"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Ask an Advisor
              </label>
              <textarea
                id="advisor-question"
                rows={4}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Ask about lease documentation, emergency aid, or Cost of Attendance appeals..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition"
              >
                <Send className="h-4 w-4" />
                <span>Send Question</span>
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
