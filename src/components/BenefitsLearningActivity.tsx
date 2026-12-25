import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Benefit } from '../types/benefits';

interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedBenefitId?: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Financial Aid Strategy',
    question:
      'Which statement is true about claiming campus non-cash perks like meal swipes, transit passes, or free software licenses?',
    options: [
      'They automatically reduce your federal Pell Grant dollar-for-dollar.',
      'They rarely reduce grant aid and help free up your cash budget.',
      'You can only pick one non-cash benefit per academic year.',
      'They must be repaid within 6 months after graduation.',
    ],
    correctIndex: 1,
    explanation:
      'Non-cash campus support benefits (meal swipes, transit passes, software licenses) generally do not displace Pell or institutional tuition grants, making them safe to stack.',
    relatedBenefitId: 'dev-cloud-creative-bundle',
  },
  {
    id: 'q2',
    topic: 'Documents & Preparation',
    question:
      'When applying for most student benefits on Eduvia, what type of academic transcript is accepted?',
    options: [
      'Only a paid, sealed official transcript mailed by the registrar.',
      'A handwritten GPA estimate signed by a classmate.',
      'An unofficial PDF transcript exported directly from your student portal.',
      'Transcripts are never used for scholarships or fellowships.',
    ],
    correctIndex: 2,
    explanation:
      'Unofficial PDF transcripts downloaded from your student portal are accepted across Eduvia programs—saving you transcript fees and processing wait times.',
    relatedBenefitId: 'first-gen-success-grant',
  },
  {
    id: 'q3',
    topic: 'Privacy & Wellness',
    question:
      'How can you protect your privacy when claiming the Wellness & Counseling Copay Waiver?',
    options: [
      'You must attach your full medical history and therapy notes.',
      'You can upload a redacted receipt or EOB showing only the date and copay amount.',
      'Claims are posted publicly to your academic department.',
      'Health benefits are only available through parent insurance.',
    ],
    correctIndex: 1,
    explanation:
      'Confidential wellness reimbursements accept redacted invoices or Explanations of Benefits (EOBs) with sensitive medical details blacked out.',
    relatedBenefitId: 'mental-health-care-fund',
  },
  {
    id: 'q4',
    topic: 'Educational Support',
    question:
      'You need a new laptop for coding labs and coursework, but it puts you over your aid estimate. What is a smart step?',
    options: [
      'Drop out of courses requiring a computer.',
      'Ignore the Tech Equity allowance and pay full retail with high-interest credit.',
      'Apply for the Tech Equity Allowance and ask Financial Aid about a Cost of Attendance (COA) appeal.',
      'Wait until after graduation to apply for student hardware support.',
    ],
    correctIndex: 2,
    explanation:
      'Documented academic hardware or medical expenses can qualify for both the Tech Equity Laptop Allowance and a Cost of Attendance (COA) adjustment.',
    relatedBenefitId: 'stem-laptop-tech-equity',
  },
  {
    id: 'q5',
    topic: 'Deadlines & Planning',
    question: 'What does a "Rolling" deadline mean for a student benefit program?',
    options: [
      'The application only opens once every four years.',
      'Applications are accepted year-round and reviewed continuously while funds last.',
      'You must resubmit your application every Monday morning.',
      'It is only open to graduating seniors.',
    ],
    correctIndex: 1,
    explanation:
      'Rolling programs review submissions continuously throughout the term—applying early gives you the best chance before funds are depleted.',
    relatedBenefitId: 'campus-meal-swipe-bundle',
  },
  {
    id: 'q6',
    topic: 'Scholarships vs. Loans',
    question:
      'How is the First-Generation Scholars Tuition Grant different from a standard student loan?',
    options: [
      'It charges daily interest while you are still taking classes.',
      'It does not need to be repaid and applies directly to your tuition balance.',
      'It can only be used for off-campus entertainment expenses.',
      'It requires a co-signer with a high credit score.',
    ],
    correctIndex: 1,
    explanation:
      'Grants and scholarships are gift aid that never needs to be repaid, directly reducing out-of-pocket tuition costs and lowering your reliance on student loans.',
    relatedBenefitId: 'first-gen-success-grant',
  },
  {
    id: 'q7',
    topic: 'Housing & Basic Needs',
    question:
      'Which document is needed to apply for the Off-Campus Housing & Utilities Relief grant?',
    options: [
      'A signed lease agreement or recent utility bill showing your name.',
      'A high school sports trophy photo.',
      'A copy of your landlord’s passport.',
      'A letter of recommendation from a neighbor.',
    ],
    correctIndex: 0,
    explanation:
      'Uploading page 1 of your active lease or a utility bill confirms your off-campus living address and monthly rent so reviewers can approve your relief stipend.',
    relatedBenefitId: 'off-campus-housing-stipend',
  },
  {
    id: 'q8',
    topic: 'Educational Support',
    question:
      'How much does it cost an enrolled student to use Peer Tutoring, Writing Center & Study Groups?',
    options: [
      '$50 per 30-minute session.',
      'Free for every actively enrolled student.',
      'Only available if you have a 4.0 GPA.',
      '$200 per semester after Financial Aid.',
    ],
    correctIndex: 1,
    explanation:
      'The Center for Academic Success offers free peer tutoring, writing consultations, and exam prep sessions to every enrolled student regardless of major or income.',
    relatedBenefitId: 'peer-tutoring-writing-support',
  },
];

interface BenefitsLearningActivityProps {
  benefits: Benefit[];
  onOpenBenefit: (benefit: Benefit) => void;
  onQuizComplete?: (score: number, totalQuestions: number) => void;
}

export function BenefitsLearningActivity({
  benefits,
  onOpenBenefit,
  onQuizComplete,
}: BenefitsLearningActivityProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => QUIZ_QUESTIONS.map(() => null)
  );
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  const score = answers.reduce<number>(
    (total, choice, idx) => (choice === QUIZ_QUESTIONS[idx].correctIndex ? total + 1 : total),
    0
  );

  const relatedBenefit = currentQuestion.relatedBenefitId
    ? benefits.find((b) => b.id === currentQuestion.relatedBenefitId)
    : undefined;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 >= QUIZ_QUESTIONS.length) {
      setIsComplete(true);
      onQuizComplete?.(score, QUIZ_QUESTIONS.length);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers(QUIZ_QUESTIONS.map(() => null));
    setIsComplete(false);
  };

  const progressPct = Math.round(
    ((currentIndex + (hasAnswered || isComplete ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100
  );
  const finalPct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
  const badgeLabel =
    finalPct >= 80
      ? 'Benefits Champion'
      : finalPct >= 50
        ? 'Aid Explorer'
        : 'Getting Started';

  return (
    <section
      aria-labelledby="learning-activity-heading"
      className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
            <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Learning Activity
          </span>
          <h2
            id="learning-activity-heading"
            className="font-display mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
          >
            Student Benefits Awareness Quiz
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Test your knowledge of scholarships, financial aid rules, privacy protections, and smart
            application habits.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-2.5 sm:self-center dark:border-slate-800 dark:bg-slate-800/50">
          <Award className="h-4.5 w-4.5 text-amber-500" aria-hidden="true" />
          <div className="text-xs">
            <span className="block font-medium text-slate-500 dark:text-slate-400">Score</span>
            <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {score} / {QUIZ_QUESTIONS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Simple Instructions */}
      <div className="grid gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-3.5 text-xs text-slate-700 sm:grid-cols-3 dark:border-indigo-900/50 dark:bg-indigo-950/25 dark:text-slate-200">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
            1
          </span>
          <span>Read each multiple-choice question carefully.</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
            2
          </span>
          <span>Select one answer option (A, B, C, or D).</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
            3
          </span>
          <span>Check the short explanation and continue.</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>
            {isComplete
              ? 'Quiz completed'
              : `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`}
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {isComplete ? (
        <div className="space-y-5">
          {/* Score Summary */}
          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-6 text-center dark:border-indigo-900/60 dark:bg-indigo-950/25 space-y-4">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-indigo-700 shadow-xs dark:bg-slate-900 dark:text-indigo-300">
                {badgeLabel}
              </span>
              <h3 className="font-display mt-2.5 text-2xl font-extrabold text-slate-900 dark:text-white">
                You scored {score} out of {QUIZ_QUESTIONS.length} ({finalPct}%)
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600 dark:text-slate-300">
                {finalPct >= 80
                  ? 'Great work! You know how to maximize student aid, protect your privacy, and avoid missing key deadlines.'
                  : finalPct >= 50
                    ? 'Solid foundation! Review the correct answers and feedback below to sharpen your benefits strategy.'
                    : 'Every question helps build awareness. Review the feedback below and retake the quiz to boost your score.'}
              </p>
            </div>

            <div className="mx-auto grid max-w-md grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-xl bg-white p-3 shadow-xs dark:bg-slate-900">
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Correct
                </span>
                <span className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {score}
                </span>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-xs dark:bg-slate-900">
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Incorrect
                </span>
                <span className="font-display text-lg font-bold text-rose-600 dark:text-rose-400">
                  {QUIZ_QUESTIONS.length - score}
                </span>
              </div>
              <div className="rounded-xl bg-white p-3 shadow-xs dark:bg-slate-900">
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Accuracy
                </span>
                <span className="font-display text-lg font-bold text-indigo-600 dark:text-indigo-400">
                  {finalPct}%
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </div>

          {/* Question-by-Question Review & Feedback */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Answer Review &amp; Feedback
            </h3>

            <ol className="space-y-3">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const chosenIdx = answers[idx];
                const answeredRight = chosenIdx === q.correctIndex;
                const chosenText = chosenIdx !== null ? q.options[chosenIdx] : 'No answer selected';
                const correctText = q.options[q.correctIndex];
                const qBenefit = q.relatedBenefitId
                  ? benefits.find((b) => b.id === q.relatedBenefitId)
                  : undefined;

                return (
                  <li
                    key={q.id}
                    className={`rounded-2xl border p-4 text-left space-y-2.5 ${
                      answeredRight
                        ? 'border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                        : 'border-rose-200/80 bg-rose-50/40 dark:border-rose-900/50 dark:bg-rose-950/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        {answeredRight ? (
                          <CheckCircle2
                            className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-600 dark:text-rose-400"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                            Q{idx + 1} · {q.topic}
                          </span>
                          <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                            {q.question}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          answeredRight
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                        }`}
                      >
                        {answeredRight ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>

                    <div className="grid gap-1.5 pl-7 text-xs">
                      <p className="text-slate-700 dark:text-slate-200">
                        <strong className="text-slate-900 dark:text-white">Your answer:</strong>{' '}
                        <span
                          className={
                            answeredRight
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-rose-700 dark:text-rose-300'
                          }
                        >
                          {chosenIdx !== null ? `${String.fromCharCode(65 + chosenIdx)}. ` : ''}
                          {chosenText}
                        </span>
                      </p>
                      {!answeredRight && (
                        <p className="text-slate-700 dark:text-slate-200">
                          <strong className="text-slate-900 dark:text-white">
                            Correct answer:
                          </strong>{' '}
                          <span className="font-medium text-emerald-700 dark:text-emerald-300">
                            {String.fromCharCode(65 + q.correctIndex)}. {correctText}
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="ml-7 flex flex-wrap items-start justify-between gap-2 rounded-xl bg-white/80 px-3 py-2 text-xs text-slate-600 dark:bg-slate-900/70 dark:text-slate-300">
                      <p className="flex items-start gap-1.5 leading-relaxed">
                        <Lightbulb
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <span>
                          <strong>Feedback:</strong> {q.explanation}
                        </span>
                      </p>
                      {qBenefit && (
                        <button
                          type="button"
                          onClick={() => onOpenBenefit(qBenefit)}
                          className="shrink-0 font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
                        >
                          View benefit
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/30">
          <div>
            <span className="inline-flex rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-indigo-700 border border-indigo-200/70 dark:bg-slate-900 dark:text-indigo-300 dark:border-indigo-800">
              {currentQuestion.topic}
            </span>
            <h3 className="font-display mt-2.5 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {currentQuestion.question}
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Choose one answer:
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isRightOption = idx === currentQuestion.correctIndex;

              let buttonClass =
                'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-700';

              if (hasAnswered) {
                if (isRightOption) {
                  buttonClass =
                    'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100';
                } else if (isSelected) {
                  buttonClass =
                    'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100';
                } else {
                  buttonClass =
                    'border-slate-200 bg-white/60 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500';
                }
              }

              return (
                <button
                  key={option}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-sm font-medium transition ${buttonClass}`}
                >
                  <span className="mt-0.5 shrink-0">
                    {hasAnswered && isRightOption ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : hasAnswered && isSelected ? (
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    ) : (
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 text-[10px] font-bold text-slate-500 dark:border-slate-600 dark:text-slate-400">
                        {String.fromCharCode(65 + idx)}
                      </span>
                    )}
                  </span>
                  <span className="leading-snug">{option}</span>
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-100'
                  : 'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100'
              }`}
            >
              <div className="flex items-start gap-2">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">
                    {isCorrect ? 'Correct!' : 'Good try — here is what to know:'}
                  </p>
                  <p className="mt-0.5 leading-relaxed">{currentQuestion.explanation}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {relatedBenefit ? (
              <button
                type="button"
                onClick={() => onOpenBenefit(relatedBenefit)}
                className="text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
              >
                Explore related: {relatedBenefit.title}
              </button>
            ) : (
              <span />
            )}

            {hasAnswered && (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                <span>
                  {currentIndex + 1 >= QUIZ_QUESTIONS.length ? 'See My Results' : 'Next Question'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
