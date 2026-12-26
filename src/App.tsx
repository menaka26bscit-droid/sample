import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ActivitiesView, ActivityEntry } from './components/ActivitiesView';
import { BenefitDrawer } from './components/BenefitDrawer';
import { DiscoverView, SortOption } from './components/DiscoverView';
import { DocumentRecord, DocumentsView } from './components/DocumentsView';
import { EligibilityView } from './components/EligibilityView';
import { GuidesView } from './components/GuidesView';
import { Header, NavTab } from './components/Header';
import { HomeView } from './components/HomeView';
import { LoginView } from './components/LoginView';
import { MobileNav } from './components/MobileNav';
import { ProgressView } from './components/ProgressView';
import { RegistrationView } from './components/RegistrationView';
import { SavedView } from './components/SavedView';
import { SplashScreen } from './components/SplashScreen';
import {
  BENEFITS_DATA,
  DEFAULT_STUDENT_PROFILE,
  GUIDE_ARTICLES,
  INITIAL_APPLICATIONS,
} from './data/benefits';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  Benefit,
  BenefitApplication,
  BenefitCategory,
  BenefitPillar,
  EligibilityResult,
  QuizProgress,
  RegisteredAccount,
  StudentProfile,
} from './types/benefits';
import {
  AuthSession,
  createAuthSession,
  hashPassword,
  INITIAL_LOGIN_GUARD,
  isLockedOut,
  isSessionValid,
  LoginGuardState,
  recordFailedAttempt,
  StoredCredential,
  verifyPassword,
} from './utils/auth';
import { evaluateEligibility } from './utils/eligibility';
import { createNotifications, type StudentNotification } from './utils/notifications';

const INITIAL_DOCUMENTS: Record<string, DocumentRecord> = {
  'Current Enrollment Verification': {
    name: 'Current Enrollment Verification',
    uploaded: true,
    fileName: 'enrollment-spring-2027.pdf',
    updatedAt: '2026-12-15',
  },
  'FAFSA / Aid Summary PDF': {
    name: 'FAFSA / Aid Summary PDF',
    uploaded: true,
    fileName: 'fafsa-summary-2026.pdf',
    updatedAt: '2026-12-15',
  },
  'Unofficial Academic Transcript': {
    name: 'Unofficial Academic Transcript',
    uploaded: true,
    fileName: 'transcript-unofficial.pdf',
    updatedAt: '2026-12-14',
  },
  'Student ID Verification': {
    name: 'Student ID Verification',
    uploaded: true,
    fileName: 'campus-id-front.jpg',
    updatedAt: '2026-12-10',
  },
  'Active .edu Email Verification': {
    name: 'Active .edu Email Verification',
    uploaded: true,
    fileName: 'edu-sso-verified',
    updatedAt: '2026-12-02',
  },
};

const INITIAL_ACTIVITIES: ActivityEntry[] = [
  {
    id: 'act-1',
    title: 'Action needed on Off-Campus Housing Relief',
    detail: 'Reviewer requested page 1 of your signed Spring lease agreement.',
    timestamp: '2026-12-22',
    type: 'application',
  },
  {
    id: 'act-2',
    title: 'First-Gen Scholars Grant moved to Under Review',
    detail: 'All 3 required verification documents confirmed.',
    timestamp: '2026-12-20',
    type: 'application',
  },
  {
    id: 'act-3',
    title: 'Uploaded FAFSA / Aid Summary PDF',
    detail: 'Saved to your Student Document Vault for reuse.',
    timestamp: '2026-12-15',
    type: 'document',
  },
  {
    id: 'act-4',
    title: 'Campus Pro Software & Cloud Pack approved',
    detail: 'Student license tokens activated via university SSO.',
    timestamp: '2026-12-02',
    type: 'application',
  },
];

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [isDark, setIsDark] = useLocalStorage<boolean>('eduvia_dark_mode', false);
  const [profile, setProfile] = useLocalStorage<StudentProfile>(
    'eduvia_student_profile',
    DEFAULT_STUDENT_PROFILE
  );
  const [registeredAccount, setRegisteredAccount] =
    useLocalStorage<RegisteredAccount | null>('eduvia_registered_account', null);
  const [credentials, setCredentials] = useLocalStorage<Record<string, StoredCredential>>(
    'eduvia_auth_credentials',
    {}
  );
  const [session, setSession] = useLocalStorage<AuthSession | null>('eduvia_auth_session', null);
  const [loginGuard, setLoginGuard] = useLocalStorage<LoginGuardState>(
    'eduvia_login_guard',
    INITIAL_LOGIN_GUARD
  );
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [savedIds, setSavedIds] = useLocalStorage<string[]>('eduvia_saved_ids', [
    'first-gen-success-grant',
    'stem-laptop-tech-equity',
  ]);
  const [savedGuideIds, setSavedGuideIds] = useLocalStorage<string[]>(
    'eduvia_saved_guide_ids',
    ['guide-stacking']
  );
  const [knownBenefitIds, setKnownBenefitIds] = useLocalStorage<string[]>(
    'eduvia_known_benefit_ids',
    BENEFITS_DATA.map(({ id }) => id)
  );
  const [readNotificationIds, setReadNotificationIds] = useLocalStorage<string[]>(
    'eduvia_read_notification_ids',
    INITIAL_ACTIVITIES.map(({ id }) => `activity:${id}`)
  );
  const [applications, setApplications] = useLocalStorage<BenefitApplication[]>(
    'eduvia_applications',
    INITIAL_APPLICATIONS
  );
  const [documents, setDocuments] = useLocalStorage<Record<string, DocumentRecord>>(
    'eduvia_documents',
    INITIAL_DOCUMENTS
  );
  const [activities, setActivities] = useLocalStorage<ActivityEntry[]>(
    'eduvia_activities',
    INITIAL_ACTIVITIES
  );
  const [quizProgress, setQuizProgress] = useLocalStorage<QuizProgress>(
    'eduvia_quiz_progress',
    {
      completed: false,
      attempts: 0,
      lastScore: 0,
      bestScore: 0,
      totalQuestions: 8,
    }
  );

  // Discover filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<'all' | BenefitPillar>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | BenefitCategory>('all');
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('match');

  // Drawer, splash & toast
  const [showSplash, setShowSplash] = useState(true);
  const [selectedBenefit, setSelectedBenefit] = useState<Benefit | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleQuizComplete = (score: number, totalQuestions: number) => {
    const today = new Date().toISOString().slice(0, 10);
    setQuizProgress((prev) => ({
      completed: true,
      attempts: prev.attempts + 1,
      lastScore: score,
      bestScore: Math.max(prev.bestScore, score),
      totalQuestions,
      lastCompletedAt: today,
    }));
    const pct = Math.round((score / totalQuestions) * 100);
    logActivity(
      `Completed Student Benefits Awareness Quiz (${pct}%)`,
      `Scored ${score} out of ${totalQuestions} questions.`,
      'profile'
    );
    setToastMessage(`Quiz completed! Scored ${score}/${totalQuestions} (${pct}%)`);
  };

  const logActivity = (
    title: string,
    detail: string,
    type: ActivityEntry['type']
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    setActivities((prev) => [
      { id: `act-${Date.now()}`, title, detail, timestamp: today, type },
      ...prev.slice(0, 24),
    ]);
  };

  const notifications = useMemo(
    () => createNotifications(activities, BENEFITS_DATA, knownBenefitIds),
    [activities, knownBenefitIds]
  );

  const markNotificationRead = (id: string) => {
    setReadNotificationIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markAllNotificationsRead = () => {
    setReadNotificationIds((prev) =>
      Array.from(new Set([...prev, ...notifications.map(({ id }) => id)]))
    );
    setKnownBenefitIds((prev) =>
      Array.from(new Set([...prev, ...BENEFITS_DATA.map(({ id }) => id)]))
    );
  };

  const handleSelectNotification = (notification: StudentNotification) => {
    if (notification.kind === 'update') {
      setActiveTab('activities');
      return;
    }

    const benefitId = notification.benefitId;
    if (notification.kind === 'new-benefit' && benefitId) {
      setKnownBenefitIds((prev) =>
        prev.includes(benefitId) ? prev : [...prev, benefitId]
      );
    }

    const benefit = BENEFITS_DATA.find(({ id }) => id === benefitId);
    if (benefit) setSelectedBenefit(benefit);
  };

  const eligibilityMap = useMemo(() => {
    const map = new Map<string, EligibilityResult>();
    for (const benefit of BENEFITS_DATA) {
      map.set(benefit.id, evaluateEligibility(benefit, profile));
    }
    return map;
  }, [profile]);

  const applicationsMap = useMemo(() => {
    const map = new Map<string, BenefitApplication>();
    for (const app of applications) {
      map.set(app.benefitId, app);
    }
    return map;
  }, [applications]);

  const uniqueDocNames = useMemo(() => {
    const set = new Set<string>();
    for (const b of BENEFITS_DATA) {
      for (const d of b.requiredDocuments) set.add(d);
    }
    return Array.from(set);
  }, []);

  const readyDocsCount = uniqueDocNames.filter((name) => documents[name]?.uploaded).length;

  const toggleSave = (id: string) => {
    const benefit = BENEFITS_DATA.find((b) => b.id === id);
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      setToastMessage(exists ? 'Removed from saved benefits' : 'Saved to your shortlist');
      if (!exists && benefit) {
        logActivity(
          `Saved ${benefit.title}`,
          `Added ${benefit.valueLabel} benefit to your shortlist.`,
          'saved'
        );
      }
      return next;
    });
  };

  const toggleSaveGuide = (id: string) => {
    const guide = GUIDE_ARTICLES.find((g) => g.id === id);
    setSavedGuideIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      setToastMessage(exists ? 'Removed guide from bookmarks' : 'Bookmarked important guide');
      if (!exists && guide) {
        logActivity(
          `Bookmarked guide: ${guide.title}`,
          `Saved ${guide.category} playbook for quick reference.`,
          'saved'
        );
      }
      return next;
    });
  };

  const isAuthenticated = isSessionValid(session);

  useEffect(() => {
    if (session && !isSessionValid(session)) {
      setSession(null);
      setToastMessage('Your session expired. Please sign in again.');
    }
  }, [session, setSession]);

  const handleCompleteRegistration = async (account: RegisteredAccount, password: string) => {
    const normalizedEmail = account.email.trim().toLowerCase();
    const { salt, hash } = await hashPassword(password);
    const cleanAccount: RegisteredAccount = { ...account, email: normalizedEmail };

    setCredentials((prev) => ({
      ...prev,
      [normalizedEmail]: {
        email: normalizedEmail,
        salt,
        hash,
        account: cleanAccount,
      },
    }));
    setRegisteredAccount(cleanAccount);
    setSession(createAuthSession(normalizedEmail, true));
    setLoginGuard(INITIAL_LOGIN_GUARD);
    setProfile((prev) => ({
      ...prev,
      name: cleanAccount.fullName,
      major: cleanAccount.major,
      year: cleanAccount.year,
      enrollment: cleanAccount.enrollment,
      housing: cleanAccount.housing,
    }));
    setActiveTab('home');
    setToastMessage(`Welcome, ${cleanAccount.fullName}! Account secured & signed in.`);
    logActivity(
      'Completed student registration & sign-in',
      `${cleanAccount.fullName} (${cleanAccount.email}) · ${cleanAccount.institution}`,
      'profile'
    );
  };

  const handleLogin = async (
    email: string,
    password: string,
    rememberMe: boolean
  ): Promise<string | null> => {
    if (isLockedOut(loginGuard)) {
      return 'Too many failed attempts. Please wait for cooldown.';
    }

    const normalizedEmail = email.trim().toLowerCase();
    const cred = credentials[normalizedEmail];
    if (!cred) {
      setLoginGuard((prev) => recordFailedAttempt(prev));
      return 'Invalid student email or password.';
    }

    const ok = await verifyPassword(password, cred.salt, cred.hash);
    if (!ok) {
      setLoginGuard((prev) => recordFailedAttempt(prev));
      return 'Invalid student email or password.';
    }

    setLoginGuard(INITIAL_LOGIN_GUARD);
    setRegisteredAccount(cred.account);
    setProfile((prev) => ({
      ...prev,
      name: cred.account.fullName,
      major: cred.account.major,
      year: cred.account.year,
      enrollment: cred.account.enrollment,
      housing: cred.account.housing,
    }));
    setSession(createAuthSession(normalizedEmail, rememberMe));
    setActiveTab('home');
    setToastMessage(`Welcome back, ${cred.account.fullName.split(' ')[0]}!`);
    logActivity('Signed in to Eduvia', `Authenticated session started for ${normalizedEmail}.`, 'profile');
    return null;
  };

  const handleDemoLogin = async () => {
    const demoEmail = 'maya.patel@university.edu';
    let demoCred = credentials[demoEmail];
    if (!demoCred) {
      const { salt, hash } = await hashPassword('EduviaDemo1!');
      demoCred = {
        email: demoEmail,
        salt,
        hash,
        account: {
          fullName: DEFAULT_STUDENT_PROFILE.name,
          email: demoEmail,
          institution: 'State University',
          studentId: 'STU-2027-0412',
          year: DEFAULT_STUDENT_PROFILE.year,
          major: DEFAULT_STUDENT_PROFILE.major,
          enrollment: DEFAULT_STUDENT_PROFILE.enrollment,
          housing: DEFAULT_STUDENT_PROFILE.housing,
          registeredAt: '2026-12-01',
        },
      };
      setCredentials((prev) => ({ ...prev, [demoEmail]: demoCred! }));
    }

    setLoginGuard(INITIAL_LOGIN_GUARD);
    setRegisteredAccount(demoCred.account);
    setProfile(DEFAULT_STUDENT_PROFILE);
    setSession(createAuthSession(demoEmail, true));
    setActiveTab('home');
    setToastMessage(`Signed in as ${demoCred.account.fullName}`);
    logActivity('Demo student sign-in', `Signed in as ${demoEmail}.`, 'profile');
  };

  const handleLogout = () => {
    const activeEmail = session?.email;
    setSession(null);
    setSelectedBenefit(null);
    setAuthMode('login');
    setActiveTab('home');
    setToastMessage('Signed out securely');
    if (activeEmail) {
      logActivity('Signed out of Eduvia', `Closed session for ${activeEmail}.`, 'profile');
    }
  };

  const handleToggleDocument = (docName: string, fileName?: string) => {
    const today = new Date().toISOString().slice(0, 10);
    const current = documents[docName];
    const nextUploaded = fileName ? true : !current?.uploaded;

    setDocuments((prev) => ({
      ...prev,
      [docName]: {
        name: docName,
        uploaded: nextUploaded,
        fileName: fileName ?? (nextUploaded ? current?.fileName : undefined),
        updatedAt: today,
      },
    }));

    if (nextUploaded) {
      setToastMessage(`Marked "${docName}" as ready`);
      logActivity(
        `Document ready: ${docName}`,
        fileName ? `Attached ${fileName} to your Document Vault.` : 'Marked ready in Document Vault.',
        'document'
      );
    } else {
      setToastMessage(`Marked "${docName}" as needed`);
    }
  };

  const handleSubmitApplication = (
    benefit: Benefit,
    completedDocuments: string[],
    note: string,
    asDraft: boolean
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    const existing = applicationsMap.get(benefit.id);

    if (existing) {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === existing.id
            ? {
                ...app,
                status: asDraft ? 'draft' : 'submitted',
                updatedAt: today,
                completedDocuments,
                applicantNote: note,
              }
            : app
        )
      );
      setToastMessage(
        asDraft
          ? `Draft updated for ${benefit.title}`
          : `Application submitted for ${benefit.title}`
      );
      logActivity(
        asDraft ? `Updated draft: ${benefit.title}` : `Submitted ${benefit.title}`,
        `Reference ${existing.referenceCode} updated with ${completedDocuments.length} documents.`,
        'application'
      );
    } else {
      const code = `EDU-26-${Math.floor(1000 + Math.random() * 9000)}`;
      const newApp: BenefitApplication = {
        id: `app-${Date.now()}`,
        benefitId: benefit.id,
        status: asDraft ? 'draft' : 'submitted',
        submittedAt: today,
        updatedAt: today,
        completedDocuments,
        applicantNote: note,
        referenceCode: code,
      };
      setApplications((prev) => [newApp, ...prev]);
      setToastMessage(
        asDraft
          ? `Saved draft for ${benefit.title}`
          : `Submitted ${benefit.title} (${code})`
      );
      logActivity(
        asDraft ? `Saved draft: ${benefit.title}` : `Submitted ${benefit.title}`,
        `Reference ${code} · ${completedDocuments.length}/${benefit.requiredDocuments.length} documents ready.`,
        'application'
      );
    }
    setSelectedBenefit(null);
  };

  const handleWithdrawApplication = (applicationId: string) => {
    const target = applications.find((a) => a.id === applicationId);
    const benefit = target ? BENEFITS_DATA.find((b) => b.id === target.benefitId) : null;
    setApplications((prev) => prev.filter((a) => a.id !== applicationId));
    setToastMessage('Application removed from tracker');
    if (benefit) {
      logActivity(
        `Withdrew ${benefit.title}`,
        'Removed application packet from Progress tracker.',
        'application'
      );
    }
  };

  const eligibleList = BENEFITS_DATA.filter(
    (b) => eligibilityMap.get(b.id)?.status === 'eligible'
  );
  const likelyList = BENEFITS_DATA.filter(
    (b) => eligibilityMap.get(b.id)?.status === 'likely'
  );
  const estimatedAnnualTotal = eligibleList.reduce((sum, b) => sum + b.estimatedValue, 0);
  const savedBenefits = BENEFITS_DATA.filter((b) => savedIds.includes(b.id));
  const savedGuides = GUIDE_ARTICLES.filter((g) => savedGuideIds.includes(g.id));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {showSplash && (
        <SplashScreen
          studentName={isAuthenticated ? profile.name : undefined}
          onFinish={() => setShowSplash(false)}
          onRegister={() => {
            setAuthMode('register');
            setActiveTab('register');
          }}
        />
      )}

      {!isAuthenticated ? (
        authMode === 'login' ? (
          <LoginView
            guard={loginGuard}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onLogin={handleLogin}
            onDemoLogin={handleDemoLogin}
            onSwitchToRegister={() => setAuthMode('register')}
          />
        ) : (
          <div className="min-h-screen px-4 py-8 sm:px-6">
            <RegistrationView
              profile={profile}
              registeredAccount={registeredAccount}
              onCompleteRegistration={handleCompleteRegistration}
              onGoHome={() => setActiveTab('home')}
              onExploreBenefits={() => setActiveTab('benefits')}
              onBackToLogin={() => setAuthMode('login')}
            />
          </div>
        )
      ) : (
        <>
          <Header
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            savedCount={savedIds.length + savedGuideIds.length}
            applicationsCount={applications.length}
            notifications={notifications}
            readNotificationIds={readNotificationIds}
            onMarkNotificationRead={markNotificationRead}
            onMarkAllNotificationsRead={markAllNotificationsRead}
            onSelectNotification={handleSelectNotification}
            profile={profile}
            onLogout={handleLogout}
          />

          <main className="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 md:pb-12 lg:px-8">
            {activeTab === 'home' && (
              <HomeView
                profile={profile}
                isRegistered={Boolean(registeredAccount)}
                sessionEmail={session?.email}
                benefits={BENEFITS_DATA}
                eligibilityMap={eligibilityMap}
                applicationsMap={applicationsMap}
                savedIds={savedIds}
                savedCount={savedIds.length + savedGuideIds.length}
                activities={activities}
                eligibleCount={eligibleList.length}
                totalBenefits={BENEFITS_DATA.length}
                estimatedAnnualTotal={estimatedAnnualTotal}
                readyDocsCount={readyDocsCount}
                totalDocsCount={uniqueDocNames.length}
                applications={applications}
                onNavigate={setActiveTab}
                onSelectPillar={(pillar) => {
                  setSelectedPillar(pillar);
                  setActiveTab('benefits');
                }}
                onToggleSave={toggleSave}
                onOpenBenefit={setSelectedBenefit}
                onLogout={handleLogout}
              />
            )}

        {activeTab === 'benefits' && (
          <DiscoverView
            profile={profile}
            benefits={BENEFITS_DATA}
            eligibilityMap={eligibilityMap}
            applicationsMap={applicationsMap}
            savedIds={savedIds}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedPillar={selectedPillar}
            onSelectPillar={setSelectedPillar}
            onlyEligible={onlyEligible}
            onToggleOnlyEligible={() => setOnlyEligible((prev) => !prev)}
            sortBy={sortBy}
            onChangeSort={setSortBy}
            onToggleSave={toggleSave}
            onOpenBenefit={setSelectedBenefit}
            onOpenEligibility={() => setActiveTab('eligibility')}
            onOpenApplications={() => setActiveTab('progress')}
          />
        )}

        {activeTab === 'eligibility' && (
          <EligibilityView
            profile={profile}
            onChangeProfile={setProfile}
            benefits={BENEFITS_DATA}
            eligibilityMap={eligibilityMap}
            eligibleCount={eligibleList.length}
            likelyCount={likelyList.length}
            estimatedAnnualTotal={estimatedAnnualTotal}
            onViewMatchedBenefits={() => {
              setOnlyEligible(true);
              setActiveTab('benefits');
            }}
            onOpenBenefit={setSelectedBenefit}
          />
        )}

        {activeTab === 'documents' && (
          <DocumentsView
            benefits={BENEFITS_DATA}
            documents={documents}
            onToggleDocument={handleToggleDocument}
          />
        )}

        {activeTab === 'activities' && (
          <ActivitiesView
            activities={activities}
            benefits={BENEFITS_DATA}
            onOpenBenefit={setSelectedBenefit}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressView
            applications={applications}
            benefits={BENEFITS_DATA}
            activities={activities}
            quizProgress={quizProgress}
            readyDocsCount={readyDocsCount}
            totalDocsCount={uniqueDocNames.length}
            eligibleCount={eligibleList.length}
            onOpenBenefit={setSelectedBenefit}
            onWithdrawApplication={handleWithdrawApplication}
            onExploreBenefits={() => setActiveTab('benefits')}
            onOpenActivities={() => setActiveTab('activities')}
            onOpenDocuments={() => setActiveTab('documents')}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            savedBenefits={savedBenefits}
            savedGuides={savedGuides}
            eligibilityMap={eligibilityMap}
            applicationsMap={applicationsMap}
            onToggleSave={toggleSave}
            onToggleSaveGuide={toggleSaveGuide}
            onOpenBenefit={setSelectedBenefit}
            onExploreBenefits={() => setActiveTab('benefits')}
            onExploreGuides={() => setActiveTab('guides')}
          />
        )}

        {activeTab === 'guides' && (
          <GuidesView
            benefits={BENEFITS_DATA}
            savedGuideIds={savedGuideIds}
            onToggleSaveGuide={toggleSaveGuide}
            onOpenBenefit={setSelectedBenefit}
          />
        )}

        {activeTab === 'register' && (
          <RegistrationView
            profile={profile}
            registeredAccount={registeredAccount}
            onCompleteRegistration={handleCompleteRegistration}
            onGoHome={() => setActiveTab('home')}
            onExploreBenefits={() => setActiveTab('benefits')}
          />
        )}
      </main>

      <MobileNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        applicationsCount={applications.length}
        savedCount={savedIds.length + savedGuideIds.length}
      />

      <BenefitDrawer
        benefit={selectedBenefit}
        eligibility={selectedBenefit ? eligibilityMap.get(selectedBenefit.id) ?? null : null}
        profile={profile}
        isSaved={selectedBenefit ? savedIds.includes(selectedBenefit.id) : false}
        existingApplication={
          selectedBenefit ? applicationsMap.get(selectedBenefit.id) : undefined
        }
        onClose={() => setSelectedBenefit(null)}
        onToggleSave={toggleSave}
        onSubmitApplication={handleSubmitApplication}
      />
        </>
      )}

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 md:bottom-6"
        >
          <div className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-lg dark:bg-white dark:text-slate-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
