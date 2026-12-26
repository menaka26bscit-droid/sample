import { describe, expect, it } from 'vitest';
import { createDefaultStudentData, isStudentData } from './studentData';

describe('createDefaultStudentData', () => {
  it('starts a new student with an isolated, empty progress record', () => {
    const account = {
      fullName: 'Jordan Lee',
      email: 'jordan@university.edu',
      institution: 'State University',
      studentId: 'STU-1001',
      year: 'Sophomore' as const,
      major: 'Biology',
      enrollment: 'full-time' as const,
      housing: 'commuter' as const,
      registeredAt: '2026-12-26',
    };

    const data = createDefaultStudentData('student-123', account);

    expect(data.registeredAccount).toEqual(account);
    expect(data.profile).toMatchObject({
      name: account.fullName,
      major: account.major,
      year: account.year,
      enrollment: account.enrollment,
      housing: account.housing,
    });

    expect(data.savedBenefitIds).toEqual([]);
    expect(data.savedGuideIds).toEqual([]);
    expect(data.applications).toEqual([]);
    expect(data.documents).toEqual({});
    expect(data.quizProgress.attempts).toBe(0);
    expect(data.activities).toHaveLength(1);
    expect(data.activities[0].id).toBe('registration:student-123');
  });

  it('does not use the demo student name for accounts without registration metadata', () => {
    const data = createDefaultStudentData('student-456', null);

    expect(data.profile.name).toBe('Student');
    expect(data.registeredAccount).toBeNull();
    expect(data.activities).toEqual([]);
  });
});

describe('isStudentData', () => {
  it('accepts the expected student record shape', () => {
    const data = {
      ...createDefaultStudentData('student-123', null),
      documents: {
        Transcript: {
          name: 'Transcript',
          uploaded: true,
          storagePath: 'student-123/00000000-0000-4000-8000-000000000000',
        },
      },
    };

    expect(isStudentData(data, 'student-123')).toBe(true);
  });

  it('rejects invalid profile values and document paths outside the student folder', () => {
    const data = createDefaultStudentData('student-123', null);
    const unsafeData = {
      ...data,
      profile: { ...data.profile, gpa: 9 },
      documents: {
        Transcript: {
          name: 'Transcript',
          uploaded: true,
          storagePath: 'another-student/private-file',
        },
      },
    };

    expect(isStudentData(unsafeData, 'student-123')).toBe(false);
    expect(
      isStudentData(
        {
          ...data,
          documents: unsafeData.documents,
        },
        'student-123'
      )
    ).toBe(false);
  });
});
