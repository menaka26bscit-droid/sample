import { describe, expect, it } from 'vitest';
import { BENEFITS_DATA, DEFAULT_STUDENT_PROFILE } from '../data/benefits';
import { evaluateEligibility, formatCurrency } from './eligibility';

describe('evaluateEligibility', () => {
  it('marks open-to-all benefits as 100% eligible for any student profile', () => {
    const cloudPack = BENEFITS_DATA.find((b) => b.id === 'dev-cloud-creative-bundle')!;
    const result = evaluateEligibility(cloudPack, {
      ...DEFAULT_STUDENT_PROFILE,
      enrollment: 'part-time',
      gpa: 2.1,
      isFirstGen: false,
      isPellEligible: false,
      isInternational: true,
    });

    expect(result.status).toBe('eligible');
    expect(result.score).toBe(100);
    expect(result.unmetCriteria).toHaveLength(0);
  });

  it('flags unmet criteria when GPA or first-gen requirement is not met', () => {
    const firstGenGrant = BENEFITS_DATA.find((b) => b.id === 'first-gen-success-grant')!;
    const result = evaluateEligibility(firstGenGrant, {
      ...DEFAULT_STUDENT_PROFILE,
      isFirstGen: false,
      gpa: 2.5,
    });

    expect(result.status).toBe('check-requirements');
    expect(result.unmetCriteria.length).toBeGreaterThanOrEqual(2);
    expect(result.score).toBeLessThan(100);
  });

  it('matches first-gen low-income full-time student to First-Gen Grant', () => {
    const firstGenGrant = BENEFITS_DATA.find((b) => b.id === 'first-gen-success-grant')!;
    const result = evaluateEligibility(firstGenGrant, DEFAULT_STUDENT_PROFILE);

    expect(result.status).toBe('eligible');
    expect(result.score).toBe(100);
  });

  it('formats currency without decimals', () => {
    expect(formatCurrency(4850)).toBe('$4,850');
  });
});
