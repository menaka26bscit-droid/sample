import { useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Mail,
  MessageSquareHeart,
  Phone,
  Send,
} from 'lucide-react';
import { FAQ_ITEMS, GUIDE_ARTICLES } from '../data/benefits';

export function GuidesView() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [questionText, setQuestionText] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState(false);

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
        {GUIDE_ARTICLES.map((guide) => (
          <article
            key={guide.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  {guide.category}
                </span>
                <span className="text-slate-400">{guide.readTime}</span>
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
        ))}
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
