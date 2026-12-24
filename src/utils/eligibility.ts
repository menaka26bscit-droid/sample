import { Benefit, EligibilityResult, StudentProfile } from '../types/benefits';

export function evaluateEligibility(
  benefit: Benefit,
  profile: StudentProfile
): EligibilityResult {
  const metCriteria: string[] = [];
  const unmetCriteria: string[] = [];
  const { rules } = benefit;

  let checksTotal = 0;
  let checksPassed = 0;

  // 1. Enrollment check
  if (rules.enrollment && rules.enrollment.length > 0) {
    checksTotal += 1;
    if (rules.enrollment.includes(profile.enrollment)) {
      checksPassed += 1;
      metCriteria.push(`Enrollment (${formatEnrollment(profile.enrollment)}) matches`);
    } else {
      unmetCriteria.push(
        `Requires ${rules.enrollment.map(formatEnrollment).join(' or ')} enrollment`
      );
    }
  }

  // 2. GPA check
  if (typeof rules.minGpa === 'number') {
    checksTotal += 1;
    if (profile.gpa >= rules.minGpa) {
      checksPassed += 1;
      metCriteria.push(`GPA ${profile.gpa.toFixed(2)} meets ${rules.minGpa.toFixed(2)}+ requirement`);
    } else {
      unmetCriteria.push(`Requires minimum ${rules.minGpa.toFixed(2)} GPA`);
    }
  }

  // 3. Housing check
  if (rules.housing && rules.housing.length > 0) {
    checksTotal += 1;
    if (rules.housing.includes(profile.housing)) {
      checksPassed += 1;
      metCriteria.push(`Housing (${formatHousing(profile.housing)}) qualifies`);
    } else {
      unmetCriteria.push(
        `Available for ${rules.housing.map(formatHousing).join(' or ')} students`
      );
    }
  }

  // 4. Income tier check
  if (rules.incomeTiers && rules.incomeTiers.length > 0) {
    checksTotal += 1;
    if (rules.incomeTiers.includes(profile.incomeTier)) {
      checksPassed += 1;
      metCriteria.push('Financial need tier aligns');
    } else {
      unmetCriteria.push('Targeted toward low/moderate financial need tiers');
    }
  }

  // 5. First-gen requirement
  if (rules.requiresFirstGen) {
    checksTotal += 1;
    if (profile.isFirstGen) {
      checksPassed += 1;
      metCriteria.push('First-generation student status verified');
    } else {
      unmetCriteria.push('Restricted to first-generation college students');
    }
  }

  // 6. Pell requirement
  if (rules.requiresPell) {
    checksTotal += 1;
    if (profile.isPellEligible) {
      checksPassed += 1;
      metCriteria.push('Pell Grant eligibility verified');
    } else {
      unmetCriteria.push('Requires federal Pell Grant eligibility');
    }
  }

  // 7. International status
  if (rules.internationalAllowed === false) {
    checksTotal += 1;
    if (!profile.isInternational) {
      checksPassed += 1;
      metCriteria.push('Domestic / eligible non-citizen status');
    } else {
      unmetCriteria.push('Requires federal Title IV / domestic eligibility');
    }
  }

  if (checksTotal === 0) {
    return {
      status: 'eligible',
      score: 100,
      metCriteria: ['Open to all enrolled students'],
      unmetCriteria: [],
    };
  }

  const ratio = checksPassed / checksTotal;
  const score = Math.round(ratio * 100);

  if (unmetCriteria.length === 0) {
    return {
      status: 'eligible',
      score: 100,
      metCriteria,
      unmetCriteria,
    };
  }

  if (ratio >= 0.6) {
    return {
      status: 'likely',
      score,
      metCriteria,
      unmetCriteria,
    };
  }

  return {
    status: 'check-requirements',
    score,
    metCriteria,
    unmetCriteria,
  };
}

export function formatEnrollment(status: StudentProfile['enrollment']): string {
  switch (status) {
    case 'full-time':
      return 'Full-Time';
    case 'part-time':
      return 'Part-Time';
    case 'graduate':
      return 'Graduate';
  }
}

export function formatHousing(housing: StudentProfile['housing']): string {
  switch (housing) {
    case 'on-campus':
      return 'On-Campus';
    case 'off-campus':
      return 'Off-Campus';
    case 'commuter':
      return 'Commuter';
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
