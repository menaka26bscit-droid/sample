export type BenefitCategory =
  | 'tuition'
  | 'housing'
  | 'tech'
  | 'transit'
  | 'health'
  | 'books';

export type BenefitPillar =
  | 'scholarships'
  | 'financial-assistance'
  | 'educational-support';

export type EnrollmentStatus = 'full-time' | 'part-time' | 'graduate';

export type HousingType = 'on-campus' | 'off-campus' | 'commuter';

export type IncomeTier = 'low' | 'moderate' | 'standard';

export type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'under-review'
  | 'approved'
  | 'action-needed';

export type EligibilityStatus = 'eligible' | 'likely' | 'check-requirements';

export interface StudentProfile {
  name: string;
  major: string;
  year: 'Freshman' | 'Sophomore' | 'Junior' | 'Senior' | 'Graduate';
  enrollment: EnrollmentStatus;
  gpa: number;
  housing: HousingType;
  incomeTier: IncomeTier;
  isFirstGen: boolean;
  isPellEligible: boolean;
  isInternational: boolean;
  hasDisabilitySupport: boolean;
}

export interface RegisteredAccount {
  fullName: string;
  email: string;
  institution: string;
  studentId: string;
  year: StudentProfile['year'];
  major: string;
  enrollment: EnrollmentStatus;
  housing: HousingType;
  registeredAt: string;
}

export interface EligibilityRule {
  enrollment?: EnrollmentStatus[];
  minGpa?: number;
  housing?: HousingType[];
  incomeTiers?: IncomeTier[];
  requiresFirstGen?: boolean;
  requiresPell?: boolean;
  internationalAllowed?: boolean;
}

export interface Benefit {
  id: string;
  title: string;
  provider: string;
  category: BenefitCategory;
  pillar: BenefitPillar;
  shortDescription: string;
  fullDescription: string;
  estimatedValue: number;
  valueLabel: string;
  deadline: string; // ISO date YYYY-MM-DD or 'Rolling'
  daysUntilDeadline: number | null; // null if rolling
  processingTime: string;
  featured?: boolean;
  tags: string[];
  requiredDocuments: string[];
  steps: string[];
  eligibilityCriteriaLabels: string[];
  rules: EligibilityRule;
}

export interface EligibilityResult {
  status: EligibilityStatus;
  score: number; // 0 - 100
  metCriteria: string[];
  unmetCriteria: string[];
}

export interface BenefitApplication {
  id: string;
  benefitId: string;
  status: ApplicationStatus;
  submittedAt: string;
  updatedAt: string;
  completedDocuments: string[];
  applicantNote: string;
  referenceCode: string;
}

export interface GuideArticle {
  id: string;
  title: string;
  readTime: string;
  category: string;
  summary: string;
  checklist: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

export interface QuizProgress {
  completed: boolean;
  attempts: number;
  lastScore: number;
  bestScore: number;
  totalQuestions: number;
  lastCompletedAt?: string;
}
