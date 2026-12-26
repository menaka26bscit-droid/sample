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
  if (!isStudentData(storedData)) {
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

function isStudentData(value: unknown): value is StudentData {
  return (
    isRecord(value) &&
    isRecord(value.profile) &&
    (value.registeredAccount === null || isRecord(value.registeredAccount)) &&
    isStringArray(value.savedBenefitIds) &&
    isStringArray(value.savedGuideIds) &&
    isStringArray(value.knownBenefitIds) &&
    isStringArray(value.readNotificationIds) &&
    Array.isArray(value.applications) &&
    isRecord(value.documents) &&
    Array.isArray(value.activities) &&
    isRecord(value.quizProgress)
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}
