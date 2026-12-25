import {
  Benefit,
  BenefitPillar,
  FaqItem,
  GuideArticle,
  StudentProfile,
  BenefitApplication,
} from '../types/benefits';

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  name: 'Maya Patel',
  major: 'Computer Science',
  year: 'Junior',
  enrollment: 'full-time',
  gpa: 3.6,
  housing: 'off-campus',
  incomeTier: 'low',
  isFirstGen: true,
  isPellEligible: true,
  isInternational: false,
  hasDisabilitySupport: false,
};

export const CATEGORY_META: Record<
  Benefit['category'],
  { label: string; shortLabel: string; accentClass: string; badgeClass: string }
> = {
  tuition: {
    label: 'Tuition & Grants',
    shortLabel: 'Tuition',
    accentClass: 'text-blue-600 dark:text-blue-400',
    badgeClass:
      'bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70',
  },
  housing: {
    label: 'Housing & Food',
    shortLabel: 'Housing',
    accentClass: 'text-emerald-600 dark:text-emerald-400',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
  },
  tech: {
    label: 'Tech & Software',
    shortLabel: 'Tech',
    accentClass: 'text-indigo-600 dark:text-indigo-400',
    badgeClass:
      'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
  },
  transit: {
    label: 'Transit & Mobility',
    shortLabel: 'Transit',
    accentClass: 'text-amber-600 dark:text-amber-400',
    badgeClass:
      'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  },
  health: {
    label: 'Health & Wellness',
    shortLabel: 'Wellness',
    accentClass: 'text-rose-600 dark:text-rose-400',
    badgeClass:
      'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70',
  },
  books: {
    label: 'Books & Supplies',
    shortLabel: 'Books',
    accentClass: 'text-violet-600 dark:text-violet-400',
    badgeClass:
      'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70',
  },
};

export const PILLAR_ORDER: BenefitPillar[] = [
  'scholarships',
  'financial-assistance',
  'educational-support',
];

export const PILLAR_META: Record<
  BenefitPillar,
  {
    label: string;
    shortLabel: string;
    description: string;
    highlights: string[];
    accentClass: string;
    badgeClass: string;
    iconClass: string;
    ctaLabel: string;
  }
> = {
  scholarships: {
    label: 'Scholarships',
    shortLabel: 'Scholarships',
    description:
      'Merit-, need-, and identity-based awards that fund tuition, research, and academic milestones without repayment.',
    highlights: [
      'Renewable tuition and first-generation awards',
      'Merit stipends for research and conferences',
      'Priority deadlines with FAFSA / aid summary',
    ],
    accentClass: 'text-blue-600 dark:text-blue-400',
    badgeClass:
      'bg-blue-50 text-blue-700 border-blue-200/80 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/70',
    iconClass: 'bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400',
    ctaLabel: 'Explore Scholarships',
  },
  'financial-assistance': {
    label: 'Financial Assistance',
    shortLabel: 'Financial Aid',
    description:
      'Grants, micro-grants, and relief programs that cover housing, meals, transit, and essential care costs.',
    highlights: [
      'Housing, utility, and meal security relief',
      'Free transit passes and wellness copay waivers',
      'Rolling emergency support with fast turnaround',
    ],
    accentClass: 'text-emerald-600 dark:text-emerald-400',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
    iconClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400',
    ctaLabel: 'Explore Financial Assistance',
  },
  'educational-support': {
    label: 'Educational Support',
    shortLabel: 'Academic Support',
    description:
      'Learning resources, hardware, software, and course materials that help you thrive in every class.',
    highlights: [
      'Laptop, software, and cloud license allowances',
      'Textbook, access code, and lab kit stipends',
      'Peer tutoring, writing center, and study support',
    ],
    accentClass: 'text-violet-600 dark:text-violet-400',
    badgeClass:
      'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70',
    iconClass: 'bg-violet-50 text-violet-600 dark:bg-violet-950/70 dark:text-violet-400',
    ctaLabel: 'Explore Educational Support',
  },
};

export const BENEFITS_DATA: Benefit[] = [
  {
    id: 'first-gen-success-grant',
    title: 'First-Generation Scholars Tuition Grant',
    provider: 'Office of Undergraduate Financial Aid',
    category: 'tuition',
    pillar: 'scholarships',
    shortDescription:
      'Renewable semester tuition award supporting first-generation college students with demonstrated financial need.',
    fullDescription:
      'Designed to close tuition gaps for first-generation undergraduate students. Funds apply directly to your student bursar account prior to semester billing, reducing out-of-pocket costs and minimizing student loan reliance.',
    estimatedValue: 2000,
    valueLabel: '$2,000 / semester',
    deadline: '2027-01-18',
    daysUntilDeadline: 25,
    processingTime: '2–3 weeks',
    featured: true,
    tags: ['First-Gen', 'Renewable', 'No Essay Required'],
    requiredDocuments: [
      'Current Enrollment Verification',
      'FAFSA / Aid Summary PDF',
      'Unofficial Academic Transcript',
    ],
    steps: [
      'Confirm first-generation status in your Eduvia student profile.',
      'Attach your latest aid summary and unofficial transcript.',
      'Submit before the priority deadline for automatic semester disbursement.',
    ],
    eligibilityCriteriaLabels: [
      'Full-time undergraduate enrollment',
      'First-generation college student',
      'Minimum 2.75 cumulative GPA',
      'Low or moderate household income tier',
    ],
    rules: {
      enrollment: ['full-time'],
      minGpa: 2.75,
      incomeTiers: ['low', 'moderate'],
      requiresFirstGen: true,
      internationalAllowed: true,
    },
  },
  {
    id: 'off-campus-housing-stipend',
    title: 'Off-Campus Housing & Utilities Relief',
    provider: 'Campus Basic Needs Coalition',
    category: 'housing',
    pillar: 'financial-assistance',
    shortDescription:
      'Monthly rent and utilities micro-grant for students leasing housing within 15 miles of campus.',
    fullDescription:
      'Supports students managing off-campus leases with rising rent and utility bills. Disbursements are issued via direct deposit at the beginning of each term to stabilize housing security.',
    estimatedValue: 1200,
    valueLabel: '$1,200 / term',
    deadline: '2027-01-05',
    daysUntilDeadline: 12,
    processingTime: '7–10 business days',
    featured: true,
    tags: ['Urgent Deadline', 'Direct Deposit', 'Rent Relief'],
    requiredDocuments: [
      'Signed Lease Agreement or Utility Bill',
      'Student ID Verification',
      'Direct Deposit Enrollment',
    ],
    steps: [
      'Verify off-campus housing status on your profile.',
      'Upload page 1 of your active lease showing your name and monthly rent.',
      'Receive direct deposit decision within 10 business days.',
    ],
    eligibilityCriteriaLabels: [
      'Full-time or part-time enrollment',
      'Living off-campus',
      'Low or moderate income tier',
    ],
    rules: {
      enrollment: ['full-time', 'part-time', 'graduate'],
      housing: ['off-campus'],
      incomeTiers: ['low', 'moderate'],
      internationalAllowed: true,
    },
  },
  {
    id: 'campus-meal-swipe-bundle',
    title: 'Community Meal Plan & Pantry Voucher',
    provider: 'Student Dining & Wellness Services',
    category: 'housing',
    pillar: 'financial-assistance',
    shortDescription:
      '45 complimentary dining hall meal swipes plus $150/month campus market grocery credit.',
    fullDescription:
      'Provides reliable access to nutritious meals across campus dining halls and the student pantry market. Credits load directly onto your digital campus card within 48 hours of approval.',
    estimatedValue: 750,
    valueLabel: '$750 value / term',
    deadline: 'Rolling',
    daysUntilDeadline: null,
    processingTime: '48 hours',
    tags: ['Rolling Review', 'Food Security', 'Instant Card Load'],
    requiredDocuments: ['Campus ID Number', 'Brief Need Statement (Optional)'],
    steps: [
      'Select your preferred dining location and dietary preferences.',
      'Submit your campus ID verification.',
      'Swipes activate automatically on your student mobile pass.',
    ],
    eligibilityCriteriaLabels: [
      'Enrolled in at least 6 credit hours',
      'Pell-eligible or low/moderate income tier',
    ],
    rules: {
      enrollment: ['full-time', 'part-time', 'graduate'],
      incomeTiers: ['low', 'moderate'],
      internationalAllowed: true,
    },
  },
  {
    id: 'stem-laptop-tech-equity',
    title: 'Tech Equity Laptop & Software Allowance',
    provider: 'Academic Computing & Innovation Fund',
    category: 'tech',
    pillar: 'educational-support',
    shortDescription:
      'Up to $850 reimbursement toward a qualifying laptop, tablet, or specialized academic hardware.',
    fullDescription:
      'Ensures every student has reliable hardware for coursework, coding labs, and remote exams. Covers new or refurbished devices as well as essential peripherals like noise-canceling headphones or external drives.',
    estimatedValue: 850,
    valueLabel: 'Up to $850',
    deadline: '2027-02-10',
    daysUntilDeadline: 48,
    processingTime: '2 weeks',
    featured: true,
    tags: ['Hardware', 'Reimbursement', 'All Majors'],
    requiredDocuments: [
      'Purchase Receipt or Quote',
      'Course Syllabus / Major Confirmation',
      'Financial Aid Summary',
    ],
    steps: [
      'Submit a pre-approval quote or recent purchase receipt from the current term.',
      'Attach proof of enrollment in your academic program.',
      'Receive reimbursement or campus bookstore voucher.',
    ],
    eligibilityCriteriaLabels: [
      'Full-time or graduate student',
      'Minimum 2.5 cumulative GPA',
      'Pell-eligible or low income tier',
    ],
    rules: {
      enrollment: ['full-time', 'graduate'],
      minGpa: 2.5,
      incomeTiers: ['low'],
      requiresPell: true,
      internationalAllowed: false,
    },
  },
  {
    id: 'dev-cloud-creative-bundle',
    title: 'Campus Pro Software & Cloud Pack',
    provider: 'University IT & Partner Perks',
    category: 'tech',
    pillar: 'educational-support',
    shortDescription:
      'Free Creative Cloud, JetBrains All Products, GitHub Pro, and $200 annual cloud compute credits.',
    fullDescription:
      'Instant license bundle for every active student. Includes full creative design suites, professional IDEs, statistical packages, and cloud hosting credits for capstones and personal projects.',
    estimatedValue: 600,
    valueLabel: 'Free · $600/yr value',
    deadline: 'Rolling',
    daysUntilDeadline: null,
    processingTime: 'Instant',
    tags: ['Instant Access', 'All Students', 'Software'],
    requiredDocuments: ['Active .edu Email Verification'],
    steps: [
      'Click Apply to generate your verified student license token.',
      'Sign in with your university SSO credentials.',
      'Redeem software keys in your dashboard.',
    ],
    eligibilityCriteriaLabels: ['Any active enrollment status', 'Valid university student ID'],
    rules: {
      enrollment: ['full-time', 'part-time', 'graduate'],
      internationalAllowed: true,
    },
  },
  {
    id: 'metro-semester-pass',
    title: 'Unlimited Metro & Campus Shuttle Pass',
    provider: 'Regional Transit Authority & Campus Mobility',
    category: 'transit',
    pillar: 'financial-assistance',
    shortDescription:
      'Zero-cost unlimited bus, light rail, and regional bike-share pass for the entire academic semester.',
    fullDescription:
      'Eliminates daily commuting expenses for students traveling between home, campus, clinical placements, and internships. Works seamlessly via mobile tap-to-ride.',
    estimatedValue: 360,
    valueLabel: '$360 / semester',
    deadline: '2027-01-12',
    daysUntilDeadline: 19,
    processingTime: '3–5 business days',
    tags: ['Commuter Friendly', 'Eco Transit', 'Tap-to-Ride'],
    requiredDocuments: ['Student ID Card Photo', 'Local Address Verification'],
    steps: [
      'Confirm your commuting or off-campus address.',
      'Choose digital mobile wallet pass or physical transit card.',
      'Activate pass before the first week of classes.',
    ],
    eligibilityCriteriaLabels: [
      'Full-time or part-time student',
      'Commuter or off-campus housing',
    ],
    rules: {
      enrollment: ['full-time', 'part-time', 'graduate'],
      housing: ['off-campus', 'commuter'],
      internationalAllowed: true,
    },
  },
  {
    id: 'mental-health-care-fund',
    title: 'Wellness & Counseling Copay Waiver',
    provider: 'Student Health & Counseling Center',
    category: 'health',
    pillar: 'financial-assistance',
    shortDescription:
      'Covers 100% of external therapy copays, telehealth visits, and prescription gap assistance up to $500/term.',
    fullDescription:
      'Removes financial barriers to mental health care and preventative wellness. Reimburses out-of-pocket counseling copays and short-term medication costs confidentially.',
    estimatedValue: 500,
    valueLabel: 'Up to $500 / term',
    deadline: 'Rolling',
    daysUntilDeadline: null,
    processingTime: '5 business days',
    tags: ['Confidential', 'Zero Copay', 'Telehealth'],
    requiredDocuments: ['Provider Receipt or EOB (Redacted Allowed)'],
    steps: [
      'Upload a redacted invoice or Explanation of Benefits showing copay amount.',
      'Select confidential reimbursement method.',
      'Funds process within 5 business days with privacy protections.',
    ],
    eligibilityCriteriaLabels: ['Any enrolled student', 'No GPA requirement'],
    rules: {
      enrollment: ['full-time', 'part-time', 'graduate'],
      internationalAllowed: true,
    },
  },
  {
    id: 'vision-dental-microgrant',
    title: 'Preventive Dental & Vision Micro-Grant',
    provider: 'Student Care Foundation',
    category: 'health',
    pillar: 'financial-assistance',
    shortDescription:
      'Covers annual eye exams, prescription glasses, or urgent dental care up to $400 per academic year.',
    fullDescription:
      'Basic student health plans often exclude routine dental and vision coverage. This micro-grant bridges the gap so students never have to skip glasses or preventive cleanings.',
    estimatedValue: 400,
    valueLabel: 'Up to $400 / year',
    deadline: '2027-02-28',
    daysUntilDeadline: 66,
    processingTime: '1–2 weeks',
    tags: ['Glasses & Dental', 'Annual Benefit'],
    requiredDocuments: ['Itemized Clinic Estimate or Paid Receipt', 'Enrollment Proof'],
    steps: [
      'Schedule an exam with any licensed optometrist or dentist.',
      'Upload the itemized invoice or treatment plan.',
      'Receive reimbursement or direct clinic payment.',
    ],
    eligibilityCriteriaLabels: [
      'Full-time or graduate enrollment',
      'Low or moderate income tier',
    ],
    rules: {
      enrollment: ['full-time', 'graduate'],
      incomeTiers: ['low', 'moderate'],
      internationalAllowed: true,
    },
  },
  {
    id: 'textbook-lab-stipend',
    title: 'Open Textbook & Lab Kit Stipend',
    provider: 'University Libraries & Provost Office',
    category: 'books',
    pillar: 'educational-support',
    shortDescription:
      '$300 semester credit for required textbooks, access codes, studio art supplies, and engineering lab kits.',
    fullDescription:
      'Reduces course material costs from day one. Can be used at the campus bookstore or submitted for reimbursement on required digital homework codes and lab safety gear.',
    estimatedValue: 300,
    valueLabel: '$300 / semester',
    deadline: '2027-01-22',
    daysUntilDeadline: 29,
    processingTime: '3–4 business days',
    tags: ['Bookstore Credit', 'Access Codes', 'STEM & Arts'],
    requiredDocuments: ['Course Registration Schedule', 'Booklist or Syllabus'],
    steps: [
      'Confirm your registered courses for the upcoming term.',
      'Submit your application for automatic bookstore credit.',
      'Use your student ID at checkout or upload external receipts.',
    ],
    eligibilityCriteriaLabels: [
      'Full-time or part-time enrollment',
      'Pell-eligible or low/moderate income tier',
    ],
    rules: {
      enrollment: ['full-time', 'part-time'],
      incomeTiers: ['low', 'moderate'],
      internationalAllowed: true,
    },
  },
  {
    id: 'merit-research-fellowship',
    title: 'Undergraduate Research & Conference Award',
    provider: 'Office of Undergraduate Research',
    category: 'tuition',
    pillar: 'scholarships',
    shortDescription:
      '$1,500 stipend plus travel reimbursement for students conducting faculty-mentored research or capstone work.',
    fullDescription:
      'Supports high-achieving undergraduates presenting papers, building prototypes, or conducting independent research across any discipline.',
    estimatedValue: 1500,
    valueLabel: '$1,500 stipend',
    deadline: '2027-02-01',
    daysUntilDeadline: 39,
    processingTime: '3 weeks',
    tags: ['Merit Based', 'Research', 'Travel Support'],
    requiredDocuments: [
      '1-Page Project Abstract',
      'Faculty Mentor Endorsement Email',
      'Unofficial Transcript',
    ],
    steps: [
      'Draft a concise 1-page summary of your research or capstone project.',
      'Include your faculty advisor contact for a one-click endorsement.',
      'Award funds disburse in two milestones.',
    ],
    eligibilityCriteriaLabels: [
      'Full-time student',
      'Minimum 3.4 cumulative GPA',
      'Open to all income tiers and international students',
    ],
      rules: {
        enrollment: ['full-time'],
        minGpa: 3.4,
        internationalAllowed: true,
      },
    },
    {
      id: 'access-opportunity-scholarship',
      title: 'Access & Opportunity Need-Based Scholarship',
      provider: 'Office of Student Financial Aid',
      category: 'tuition',
      pillar: 'scholarships',
      shortDescription:
        'Renewable $1,250 annual scholarship for students with demonstrated financial need who are making steady academic progress.',
      fullDescription:
        'Bridges the gap between federal aid and remaining tuition balances. Awarded each academic year based on FAFSA verification and satisfactory academic progress, with priority given to Pell-eligible students.',
      estimatedValue: 1250,
      valueLabel: '$1,250 / year',
      deadline: '2027-02-15',
      daysUntilDeadline: 52,
      processingTime: '2–4 weeks',
      tags: ['Need-Based', 'Renewable', 'No Essay Required'],
      requiredDocuments: ['FAFSA / Aid Summary PDF', 'Unofficial Academic Transcript'],
      steps: [
        'Confirm your FAFSA / aid summary is current for the award year.',
        'Attach your unofficial transcript showing satisfactory academic progress.',
        'Submit before the priority date for automatic renewal consideration.',
      ],
      eligibilityCriteriaLabels: [
        'Full-time or part-time enrollment',
        'Low or moderate household income tier',
        'Minimum 2.25 cumulative GPA',
      ],
      rules: {
        enrollment: ['full-time', 'part-time'],
        minGpa: 2.25,
        incomeTiers: ['low', 'moderate'],
        internationalAllowed: true,
      },
    },
    {
      id: 'peer-tutoring-writing-support',
      title: 'Peer Tutoring, Writing Center & Study Groups',
      provider: 'Center for Academic Success',
      category: 'books',
      pillar: 'educational-support',
      shortDescription:
        'Free one-on-one peer tutoring, writing feedback, and exam prep workshops for every enrolled student.',
      fullDescription:
        'Connects students with trained peer tutors across core STEM, business, and humanities courses. Includes unlimited 30-minute writing consultations, weekly review sessions, and accessible study materials at no cost.',
      estimatedValue: 450,
      valueLabel: 'Free · $450/term value',
      deadline: 'Rolling',
      daysUntilDeadline: null,
      processingTime: 'Instant',
      tags: ['Free Tutoring', 'Writing Center', 'All Majors'],
      requiredDocuments: ['Active .edu Email Verification', 'Course Registration Schedule'],
      steps: [
        'Select your course and preferred tutoring format (in-person or online).',
        'Confirm your course schedule to match you with a trained peer tutor.',
        'Book sessions instantly through the academic success portal.',
      ],
      eligibilityCriteriaLabels: ['Any active enrollment status', 'Open to all income tiers'],
      rules: {
        enrollment: ['full-time', 'part-time', 'graduate'],
        internationalAllowed: true,
      },
    },
  ];

export const INITIAL_APPLICATIONS: BenefitApplication[] = [
  {
    id: 'app-101',
    benefitId: 'dev-cloud-creative-bundle',
    status: 'approved',
    submittedAt: '2026-12-02',
    updatedAt: '2026-12-02',
    completedDocuments: ['Active .edu Email Verification'],
    applicantNote: 'Verified CS Junior SSO account for JetBrains & cloud credits.',
    referenceCode: 'EDU-26-8841',
  },
  {
    id: 'app-102',
    benefitId: 'first-gen-success-grant',
    status: 'under-review',
    submittedAt: '2026-12-15',
    updatedAt: '2026-12-20',
    completedDocuments: [
      'Current Enrollment Verification',
      'FAFSA / Aid Summary PDF',
      'Unofficial Academic Transcript',
    ],
    applicantNote: 'Spring 2027 renewal packet submitted with updated GPA.',
    referenceCode: 'EDU-26-9104',
  },
  {
    id: 'app-103',
    benefitId: 'off-campus-housing-stipend',
    status: 'action-needed',
    submittedAt: '2026-12-18',
    updatedAt: '2026-12-22',
    completedDocuments: ['Student ID Verification', 'Direct Deposit Enrollment'],
    applicantNote: 'Need to upload signed renewal page of lease agreement.',
    referenceCode: 'EDU-26-9277',
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'guide-stacking',
    title: 'How to Stack Benefits Without Reducing Financial Aid',
    readTime: '4 min read',
    category: 'Aid Strategy',
    summary:
      'Learn which campus micro-grants, transit passes, and tech stipends are exempt from Cost of Attendance aid adjustments.',
    checklist: [
      'Non-cash perks (meal swipes, transit passes, software licenses) rarely reduce grant aid.',
      'Always report external cash scholarships to Financial Aid so they replace loans first, not grants.',
      'Request a Cost of Attendance (COA) appeal if you have documented laptop or medical expenses.',
    ],
  },
  {
    id: 'guide-emergency',
    title: '48-Hour Emergency Aid & Basic Needs Playbook',
    readTime: '3 min read',
    category: 'Urgent Support',
    summary:
      'Facing an unexpected rent shortfall, medical bill, or broken laptop before finals? Here is the fastest path to bridge funding.',
    checklist: [
      'Submit the Basic Needs intake form first — funds clear in 48–72 hours.',
      'Gather a screenshot of the bill, invoice, or lease notice to speed up verification.',
      'Combine Community Meal Swipes with Off-Campus Relief to free up immediate cash.',
    ],
  },
  {
    id: 'guide-docs',
    title: 'One-Time Document Vault Checklist',
    readTime: '2 min read',
    category: 'Preparation',
    summary:
      'Keep these four PDFs ready on your phone so completing any student benefit application takes under 3 minutes.',
    checklist: [
      'Unofficial academic transcript PDF (download from student portal)',
      'Financial Aid Award Letter / FAFSA Submission Summary',
      'Proof of local address (page 1 of lease or utility statement)',
      'Clear photo of front/back of your Student ID card',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    topic: 'Eligibility',
    question: 'Does applying for multiple Eduvia benefits hurt my financial aid package?',
    answer:
      'Most campus support benefits—such as transit passes, software bundles, emergency meal swipes, and basic-needs micro-grants—are structured so they do not displace your federal Pell or institutional tuition grants. If a cash award triggers a Cost of Attendance cap, financial aid counselors typically reduce student loans first.',
  },
  {
    id: 'faq-2',
    topic: 'Documents',
    question: 'Do I need official sealed transcripts to apply?',
    answer:
      'No. Every program on Eduvia accepts unofficial PDF transcripts exported directly from your student portal, saving you transcript fees and wait times.',
  },
  {
    id: 'faq-3',
    topic: 'Privacy',
    question: 'Who sees my income tier and health benefit claims?',
    answer:
      'Your eligibility profile is stored locally in your browser on Eduvia, and wellness claims allow redacted receipts showing only the provider date, student name, and copay amount.',
  },
  {
    id: 'faq-4',
    topic: 'Deadlines',
    question: 'What happens if I miss a priority deadline?',
    answer:
      'Programs marked "Rolling" accept applications year-round while funds last. For fixed-deadline grants, you can still submit a late consideration note through the Campus Basic Needs Office if you experienced a sudden financial change.',
  },
];

export interface DocumentGuide {
  description: string;
  formatHint: string;
  category: string;
}

export const DOCUMENT_DESCRIPTIONS: Record<string, DocumentGuide> = {
  'Current Enrollment Verification': {
    description:
      'Official confirmation from the registrar showing your active enrollment status and credit hours for the current term.',
    formatHint: 'PDF from student portal',
    category: 'Enrollment',
  },
  'FAFSA / Aid Summary PDF': {
    description:
      'Your latest FAFSA Submission Summary or financial aid award letter used to verify financial need and Pell eligibility.',
    formatHint: 'PDF (latest award year)',
    category: 'Financial Aid',
  },
  'Unofficial Academic Transcript': {
    description:
      'A current unofficial transcript exported from your student portal showing completed courses and cumulative GPA.',
    formatHint: 'PDF (no seal required)',
    category: 'Academic',
  },
  'Unofficial Transcript': {
    description:
      'A recent copy of your unofficial academic transcript showing your cumulative GPA and coursework history.',
    formatHint: 'PDF (no seal required)',
    category: 'Academic',
  },
  'Signed Lease Agreement or Utility Bill': {
    description:
      'Page 1 of your active off-campus lease or a recent utility bill displaying your name, residential address, and monthly cost.',
    formatHint: 'PDF, PNG, or JPG',
    category: 'Housing',
  },
  'Student ID Verification': {
    description:
      'Clear image of the front of your current university ID card confirming your student name, photo, and ID number.',
    formatHint: 'PNG, JPG, or PDF',
    category: 'Identity',
  },
  'Student ID Card Photo': {
    description:
      'A legible photo of your active student ID card used to issue transit passes and verify campus affiliation.',
    formatHint: 'PNG or JPG',
    category: 'Identity',
  },
  'Campus ID Number': {
    description:
      'Your 8-to-10-digit university student ID number so approved dining credits load directly to your campus card.',
    formatHint: 'ID number or card screenshot',
    category: 'Identity',
  },
  'Direct Deposit Enrollment': {
    description:
      'Confirmation screenshot showing an active direct deposit account in your student bursar portal for faster grant payouts.',
    formatHint: 'PDF or screenshot (mask account digits)',
    category: 'Financial Aid',
  },
  'Brief Need Statement (Optional)': {
    description:
      'An optional 2–4 sentence note describing your current meal or financial need to help reviewers prioritize urgent requests.',
    formatHint: 'Plain text or PDF',
    category: 'Financial Aid',
  },
  'Purchase Receipt or Quote': {
    description:
      'Itemized vendor receipt for a qualifying device or a pre-approval price quote from an authorized retailer.',
    formatHint: 'PDF or screenshot with price',
    category: 'Academic',
  },
  'Course Syllabus / Major Confirmation': {
    description:
      'A syllabus or department letter confirming the hardware, software, or equipment required for your major or courses.',
    formatHint: 'PDF from course LMS',
    category: 'Academic',
  },
  'Financial Aid Summary': {
    description:
      'Summary of your current semester financial aid package to confirm eligibility for need-based technology allowances.',
    formatHint: 'PDF from aid portal',
    category: 'Financial Aid',
  },
  'Active .edu Email Verification': {
    description:
      'Single sign-on verification of your active university .edu email address for instant access to software and support tools.',
    formatHint: 'University SSO / .edu email',
    category: 'Identity',
  },
  'Local Address Verification': {
    description:
      'A recent statement, lease excerpt, or campus profile screenshot confirming your commuting or off-campus address.',
    formatHint: 'PDF, PNG, or JPG',
    category: 'Housing',
  },
  'Provider Receipt or EOB (Redacted Allowed)': {
    description:
      'Receipt or insurance Explanation of Benefits showing the service date and copay amount; sensitive medical details may be redacted.',
    formatHint: 'PDF, PNG, or JPG (redact PHI)',
    category: 'Health',
  },
  'Itemized Clinic Estimate or Paid Receipt': {
    description:
      'Itemized estimate or paid invoice from a licensed optometrist or dentist detailing covered exam, glasses, or dental costs.',
    formatHint: 'PDF, PNG, or JPG',
    category: 'Health',
  },
  'Enrollment Proof': {
    description:
      'Current class schedule or enrollment letter confirming active student status during the term you seek support.',
    formatHint: 'PDF from student portal',
    category: 'Enrollment',
  },
  'Course Registration Schedule': {
    description:
      'Your official list of registered courses for the upcoming term, used to confirm required materials and tutoring eligibility.',
    formatHint: 'PDF or portal screenshot',
    category: 'Enrollment',
  },
  'Booklist or Syllabus': {
    description:
      'Required textbooks, access codes, or lab kit list from your course syllabus or campus bookstore portal.',
    formatHint: 'PDF or screenshot',
    category: 'Academic',
  },
  '1-Page Project Abstract': {
    description:
      'A concise one-page overview outlining your research question, methodology, expected outcomes, and project timeline.',
    formatHint: 'PDF (max 1 page)',
    category: 'Research',
  },
  'Faculty Mentor Endorsement Email': {
    description:
      'A brief confirmation email or signed note from your supervising faculty member endorsing your research or capstone project.',
    formatHint: 'PDF or email screenshot',
    category: 'Research',
  },
};

export function getDocumentGuide(docName: string): DocumentGuide {
  return (
    DOCUMENT_DESCRIPTIONS[docName] ?? {
      description:
        'Supporting verification document required by the program reviewer to confirm your eligibility and process your request.',
      formatHint: 'PDF, PNG, or JPG',
      category: 'Verification',
    }
  );
}
