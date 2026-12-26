import type { User } from '@supabase/supabase-js';
import { BENEFITS_DATA, DEFAULT_STUDENT_PROFILE } from '../data/benefits';
import type { QuizProgress, RegisteredAccount, StudentProfile } from '../types/benefits';
import type { StudentData } from '../types/studentData';
import { supabase } from './supabase';

const EMPTY_QUIZ_PROGRESS: QuizProgress = {
  completed: false,
  attempts: 0,
  lastScore: 0,
  bestScore: 0,
  totalQuestions: 8,
};

export function createDefaultStudentData(
  userId: string,
  account: RegisteredAccount | null
): StudentData {
  const profile: StudentProfile = account
    ? {
        ...DEFAULT_STUDENT_PROFILE,
        name: account.fullName,
        major: account.major,
        year: account.year,
        enrollment: account.enrollment,
        housing: account.housing,
      }
    : { ...DEFAULT_STUDENT_PROFILE, name: 'Student' };

  return {
    profile,
    registeredAccount: account,
    savedBenefitIds: [],
    savedGuideIds: [],
    knownBenefitIds: BENEFITS_DATA.map(({ id }) => id),
    readNotificationIds: [],
    applications: [],
    documents: {},
    activities: account
      ? [
          {
            id: `registration:${userId}`,
            title: 'Student account created',
            detail: 'Your Eduvia student profile is ready.',
            timestamp: account.registeredAt,
            type: 'profile',
          },
        ]
      : [],
    quizProgress: { ...EMPTY_QUIZ_PROGRESS },
  };
}

export function getRegisteredAccountFromUser(user: User): RegisteredAccount | null {
  const metadata = user.user_metadata;
  if (!isRecord(metadata)) return null;
  return parseRegisteredAccount(metadata.registeredAccount);
}

export async function loadStudentData(userId: string): Promise<StudentData | null> {
  if (!supabase) throw new Error('Supabase is not configured.');

  const { data, error } = await supabase
    .from('student_data')
    .select('data')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  const storedData: unknown = data?.data;
  if (storedData === null || storedData === undefined) return null;
  if (!isStudentData(storedData, userId)) {
    throw new Error('The saved student record has an unsupported format.');
  }
  return storedData;
}

export async function saveStudentData(userId: string, data: StudentData): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured.');

  const { error } = await supabase.from('student_data').upsert(
    {
      user_id: userId,
      data,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );

  if (error) throw error;
}

function parseRegisteredAccount(value: unknown): RegisteredAccount | null {
  if (!isRecord(value)) return null;

  const {
    fullName,
    email,
    institution,
    studentId,
    year,
    major,
    enrollment,
    housing,
    registeredAt,
  } = value;
  const validYear =
    year === 'Freshman' ||
    year === 'Sophomore' ||
    year === 'Junior' ||
    year === 'Senior' ||
    year === 'Graduate';
  const validEnrollment =
    enrollment === 'full-time' || enrollment === 'part-time' || enrollment === 'graduate';
  const validHousing =
    housing === 'on-campus' || housing === 'off-campus' || housing === 'commuter';

  if (
    typeof fullName !== 'string' ||
    typeof email !== 'string' ||
    typeof institution !== 'string' ||
    typeof studentId !== 'string' ||
    !validYear ||
    typeof major !== 'string' ||
    !validEnrollment ||
    !validHousing ||
    typeof registeredAt !== 'string'
  ) {
    return null;
  }

  return {
    fullName,
    email,
    institution,
    studentId,
    year,
    major,
    enrollment,
    housing,
    registeredAt,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isStudentData(value: unknown, userId: string): value is StudentData {
  return (
    isRecord(value) &&
    isStudentProfile(value.profile) &&
    (value.registeredAccount === null || parseRegisteredAccount(value.registeredAccount) !== null) &&
    isStringArray(value.savedBenefitIds) &&
    isStringArray(value.savedGuideIds) &&
    isStringArray(value.knownBenefitIds) &&
    isStringArray(value.readNotificationIds) &&
    Array.isArray(value.applications) &&
    value.applications.every(isBenefitApplication) &&
    isDocumentRecordMap(value.documents, userId) &&
    Array.isArray(value.activities) &&
    value.activities.every(isActivityEntry) &&
    isQuizProgress(value.quizProgress)
  );
}

function isStudentProfile(value: unknown): value is StudentProfile {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    typeof value.major === 'string' &&
    typeof value.year === 'string' &&
    ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'].includes(value.year) &&
    typeof value.enrollment === 'string' &&
    ['full-time', 'part-time', 'graduate'].includes(value.enrollment) &&
    typeof value.gpa === 'number' &&
    Number.isFinite(value.gpa) &&
    value.gpa >= 0 &&
    value.gpa <= 4 &&
    typeof value.housing === 'string' &&
    ['on-campus', 'off-campus', 'commuter'].includes(value.housing) &&
    typeof value.incomeTier === 'string' &&
    ['low', 'moderate', 'standard'].includes(value.incomeTier) &&
    typeof value.isFirstGen === 'boolean' &&
    typeof value.isPellEligible === 'boolean' &&
    typeof value.isInternational === 'boolean' &&
    typeof value.hasDisabilitySupport === 'boolean'
  );
}

function isBenefitApplication(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.benefitId === 'string' &&
    typeof value.status === 'string' &&
    ['draft', 'submitted', 'under-review', 'approved', 'action-needed'].includes(value.status) &&
    typeof value.submittedAt === 'string' &&
    typeof value.updatedAt === 'string' &&
    isStringArray(value.completedDocuments) &&
    typeof value.applicantNote === 'string' &&
    typeof value.referenceCode === 'string'
  );
}

function isDocumentRecordMap(value: unknown, userId: string): boolean {
  if (!isRecord(value)) return false;

  return Object.entries(value).every(([name, record]) => {
    if (
      !isRecord(record) ||
      record.name !== name ||
      typeof record.uploaded !== 'boolean' ||
      (record.fileName !== undefined && typeof record.fileName !== 'string') ||
      (record.updatedAt !== undefined && typeof record.updatedAt !== 'string')
    ) {
      return false;
    }

    if (record.storagePath === undefined) return true;
    if (typeof record.storagePath !== 'string') return false;
    const pathParts = record.storagePath.split('/');
    return pathParts.length === 2 && pathParts[0] === userId && Boolean(pathParts[1]);
  });
}

function isActivityEntry(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.detail === 'string' &&
    typeof value.timestamp === 'string' &&
    typeof value.type === 'string' &&
    ['application', 'document', 'profile', 'saved'].includes(value.type)
  );
}

function isQuizProgress(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.completed === 'boolean' &&
    typeof value.attempts === 'number' &&
    Number.isInteger(value.attempts) &&
    value.attempts >= 0 &&
    typeof value.totalQuestions === 'number' &&
    Number.isInteger(value.totalQuestions) &&
    value.totalQuestions > 0 &&
    typeof value.lastScore === 'number' &&
    Number.isInteger(value.lastScore) &&
    value.lastScore >= 0 &&
    value.lastScore <= value.totalQuestions &&
    typeof value.bestScore === 'number' &&
    Number.isInteger(value.bestScore) &&
    value.bestScore >= value.lastScore &&
    value.bestScore <= value.totalQuestions &&
    (value.lastCompletedAt === undefined || typeof value.lastCompletedAt === 'string')
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}
