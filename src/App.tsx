import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { Session } from '@supabase/supabase-js';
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
import { RegistrationView, type RegistrationResult } from './components/RegistrationView';
import { SavedView } from './components/SavedView';
import { SplashScreen } from './components/SplashScreen';
import {
  BENEFITS_DATA,
  DEFAULT_STUDENT_PROFILE,
  GUIDE_ARTICLES,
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
  INITIAL_LOGIN_GUARD,
  isLockedOut,
  LoginGuardState,
  recordFailedAttempt,
} from './utils/auth';
import { evaluateEligibility } from './utils/eligibility';
import { createNotifications, type StudentNotification } from './utils/notifications';
import { getDocumentFileError } from './utils/documents';
import { supabase, supabaseConfigured } from './lib/supabase';
import {
  createDefaultStudentData,
  getRegisteredAccountFromUser,
  loadStudentData,
  saveStudentData,
} from './lib/studentData';
import type { StudentData } from './types/studentData';

const SIGNED_OUT_PROFILE: StudentProfile = { ...DEFAULT_STUDENT_PROFILE, name: 'Student' };
const STUDENT_DOCUMENTS_BUCKET = 'student-documents';

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'An unexpected error occurred.';
}

function createActivityEntry(
  title: string,
  detail: string,
  type: ActivityEntry['type']
): ActivityEntry {
  return {
    id: `act-${crypto.randomUUID()}`,
    title,
    detail,
    timestamp: new Date().toISOString().slice(0, 10),
    type,
  };
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [isDark, setIsDark] = useLocalStorage<boolean>('eduvia_dark_mode', false);
  const [profile, setProfile] = useState<StudentProfile>(SIGNED_OUT_PROFILE);
  const [registeredAccount, setRegisteredAccount] = useState<RegisteredAccount | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loginGuard, setLoginGuard] = useLocalStorage<LoginGuardState>(
    'eduvia_login_guard',
    INITIAL_LOGIN_GUARD
  );
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedGuideIds, setSavedGuideIds] = useState<string[]>([]);
  const [knownBenefitIds, setKnownBenefitIds] = useState<string[]>([]);
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>([]);
  const [applications, setApplications] = useState<BenefitApplication[]>([]);
  const [documents, setDocuments] = useState<Record<string, DocumentRecord>>({});
  const [activities, setActivities] = useState<ActivityEntry[]>([]);
  const [quizProgress, setQuizProgress] = useState<QuizProgress>({
    completed: false,
    attempts: 0,
    lastScore: 0,
    bestScore: 0,
    totalQuestions: 8,
  });
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [studentDataLoading, setStudentDataLoading] = useState(false);
  const [studentDataLoadError, setStudentDataLoadError] = useState<string | null>(null);
  const [studentDataSaveError, setStudentDataSaveError] = useState<string | null>(null);
  const [studentDataLoadAttempt, setStudentDataLoadAttempt] = useState(0);
  const [studentDataSaveAttempt, setStudentDataSaveAttempt] = useState(0);
  const loadedUserId = useRef<string | null>(null);
  const studentDataSaveQueue = useRef<Promise<void>>(Promise.resolve());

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

  const studentData = useMemo<StudentData>(
    () => ({
      profile,
      registeredAccount,
      savedBenefitIds: savedIds,
      savedGuideIds,
      knownBenefitIds,
      readNotificationIds,
      applications,
      documents,
      activities,
      quizProgress,
    }),
    [
      profile,
      registeredAccount,
      savedIds,
      savedGuideIds,
      knownBenefitIds,
      readNotificationIds,
      applications,
      documents,
      activities,
      quizProgress,
    ]
  );
  const studentDataRef = useRef(studentData);
  studentDataRef.current = studentData;

  const queueStudentDataSave = (userId: string, data: StudentData): Promise<void> => {
    const queuedSave = studentDataSaveQueue.current
      .catch(() => undefined)
      .then(() => saveStudentData(userId, data));
    studentDataSaveQueue.current = queuedSave;
    return queuedSave;
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setAuthError(null);
      setAuthLoading(false);
    });

    void supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setAuthError(error.message);
        setSession(data.session);
        setAuthLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setAuthError(getErrorMessage(error));
        setAuthLoading(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const userId = session?.user.id;

  useEffect(() => {
    let active = true;

    if (!session || !userId) {
      loadedUserId.current = null;
      setStudentDataLoading(false);
      setStudentDataLoadError(null);
      setStudentDataSaveError(null);
      setProfile(SIGNED_OUT_PROFILE);
      setRegisteredAccount(null);
      setSavedIds([]);
      setSavedGuideIds([]);
      setKnownBenefitIds([]);
      setReadNotificationIds([]);
      setApplications([]);
      setDocuments({});
      setActivities([]);
      setQuizProgress({
        completed: false,
        attempts: 0,
        lastScore: 0,
        bestScore: 0,
        totalQuestions: 8,
      });
      return () => {
        active = false;
      };
    }

    loadedUserId.current = null;
    setStudentDataLoading(true);
    setStudentDataLoadError(null);

    void loadStudentData(userId)
      .then((storedData) => {
        if (!active) return;
        const nextData =
          storedData ??
          createDefaultStudentData(userId, getRegisteredAccountFromUser(session.user));
        setProfile(nextData.profile);
        setRegisteredAccount(nextData.registeredAccount);
        setSavedIds(nextData.savedBenefitIds);
        setSavedGuideIds(nextData.savedGuideIds);
        setKnownBenefitIds(nextData.knownBenefitIds);
        setReadNotificationIds(nextData.readNotificationIds);
        setApplications(nextData.applications);
        setDocuments(nextData.documents);
        setActivities(nextData.activities);
        setQuizProgress(nextData.quizProgress);
        loadedUserId.current = userId;
        setStudentDataLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setStudentDataLoadError(getErrorMessage(error));
        setStudentDataLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId, studentDataLoadAttempt]);

  useEffect(() => {
    if (!userId || loadedUserId.current !== userId || studentDataLoading) return;

    let active = true;
    const timeout = window.setTimeout(() => {
      void queueStudentDataSave(userId, studentData)
        .then(() => {
          if (active) setStudentDataSaveError(null);
        })
        .catch((error: unknown) => {
          if (active) setStudentDataSaveError(getErrorMessage(error));
        });
    }, 350);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [userId, studentData, studentDataLoading, studentDataSaveAttempt]);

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
    const activity = createActivityEntry(title, detail, type);
    setActivities((prev) => [activity, ...prev.slice(0, 24)]);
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
    const exists = savedIds.includes(id);
    setSavedIds((prev) => {
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
    setToastMessage(exists ? 'Removed from saved benefits' : 'Saved to your shortlist');
    if (!exists && benefit) {
      logActivity(
        `Saved ${benefit.title}`,
        `Added ${benefit.valueLabel} benefit to your shortlist.`,
        'saved'
      );
    }
  };

  const toggleSaveGuide = (id: string) => {
    const guide = GUIDE_ARTICLES.find((g) => g.id === id);
    const exists = savedGuideIds.includes(id);
    setSavedGuideIds((prev) => {
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
    setToastMessage(exists ? 'Removed guide from bookmarks' : 'Bookmarked important guide');
    if (!exists && guide) {
      logActivity(
        `Bookmarked guide: ${guide.title}`,
        `Saved ${guide.category} playbook for quick reference.`,
        'saved'
      );
    }
  };

  const isAuthenticated = Boolean(session);

  const handleCompleteRegistration = async (
    account: RegisteredAccount,
    password: string
  ): Promise<RegistrationResult> => {
    if (!supabase) {
      return {
        success: false,
        error: 'Database connection is not configured. Add the Supabase environment settings and restart the app.',
      };
    }

    const normalizedEmail = account.email.trim().toLowerCase();
    const cleanAccount: RegisteredAccount = { ...account, email: normalizedEmail };

    if (session) {
      if (
        session.user.email &&
        normalizedEmail !== session.user.email.trim().toLowerCase()
      ) {
        return {
          success: false,
          error: 'Sign-in email changes require a separate verification flow.',
        };
      }

      const { error } = await supabase.auth.updateUser({
        data: { registeredAccount: cleanAccount },
      });
      if (error) return { success: false, error: error.message };

      setRegisteredAccount(cleanAccount);
      setProfile((prev) => ({
        ...prev,
        name: cleanAccount.fullName,
        major: cleanAccount.major,
        year: cleanAccount.year,
        enrollment: cleanAccount.enrollment,
        housing: cleanAccount.housing,
      }));
      setToastMessage('Student account details updated.');
      logActivity(
        'Updated student account details',
        `${cleanAccount.fullName} · ${cleanAccount.institution}`,
        'profile'
      );
      return { success: true, confirmationRequired: false };
    }

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: { data: { registeredAccount: cleanAccount } },
    });
    if (error) return { success: false, error: error.message };
    if (!data.user) {
      return { success: false, error: 'Supabase did not return a student account.' };
    }

    setLoginGuard(INITIAL_LOGIN_GUARD);
    if (data.session) {
      setActiveTab('home');
      setToastMessage(`Welcome, ${cleanAccount.fullName}! Your account is ready.`);
    }
    return { success: true, confirmationRequired: !data.session };
  };

  const handleLogin = async (
    email: string,
    password: string
  ): Promise<string | null> => {
    if (!supabase) {
      return 'Database connection is not configured. Add the Supabase environment settings and restart the app.';
    }
    if (isLockedOut(loginGuard)) {
      return 'Too many failed attempts. Please wait for cooldown.';
    }

    const normalizedEmail = email.trim().toLowerCase();
    const { error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });
    if (error) {
      if (error.status === 400) {
        setLoginGuard((prev) => recordFailedAttempt(prev));
        return 'Invalid student email or password.';
      }
      return error.message;
    }

    setLoginGuard(INITIAL_LOGIN_GUARD);
    setActiveTab('home');
    setToastMessage('Welcome back!');
    return null;
  };

  const handleLogout = async () => {
    if (!supabase) return;
    if (session && loadedUserId.current === session.user.id) {
      try {
        await queueStudentDataSave(session.user.id, studentData);
        setStudentDataSaveError(null);
      } catch (error) {
        setStudentDataSaveError(getErrorMessage(error));
        return;
      }
    }
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setToastMessage(`Sign out failed: ${error.message}`);
        return;
      }
    } catch (error) {
      setToastMessage(`Sign out failed: ${getErrorMessage(error)}`);
      return;
    }
    setSelectedBenefit(null);
    setAuthMode('login');
    setActiveTab('home');
    setToastMessage('Signed out securely');
  };

  const handleToggleDocument = (docName: string) => {
    const today = new Date().toISOString().slice(0, 10);
    const current = documents[docName];
    const nextUploaded = !current?.uploaded;

    setDocuments((prev) => ({
      ...prev,
      [docName]: {
        name: docName,
        uploaded: nextUploaded,
        fileName: current?.fileName,
        storagePath: current?.storagePath,
        updatedAt: today,
      },
    }));

    if (nextUploaded) {
      setToastMessage(`Marked "${docName}" as ready`);
      logActivity(
        `Document ready: ${docName}`,
        'Marked ready in Document Vault.',
        'document'
      );
    } else {
      setToastMessage(`Marked "${docName}" as needed`);
    }
  };

  const handleUploadDocument = async (
    docName: string,
    file: File
  ): Promise<{ warning?: string }> => {
    const fileError = getDocumentFileError(file);
    if (fileError) throw new Error(fileError);
    if (!supabase || !session || loadedUserId.current !== session.user.id) {
      throw new Error('Your secure document storage is not ready. Please try again after your account loads.');
    }

    const userId = session.user.id;
    const storage = supabase.storage.from(STUDENT_DOCUMENTS_BUCKET);
    const storagePath = `${userId}/${crypto.randomUUID()}`;
    const { error: uploadError } = await storage.upload(storagePath, file, {
      contentType: file.type,
      upsert: false,
    });
    if (uploadError) throw uploadError;

    const latestData = studentDataRef.current;
    const today = new Date().toISOString().slice(0, 10);
    const nextDocuments = {
      ...latestData.documents,
      [docName]: {
        name: docName,
        uploaded: true,
        fileName: file.name,
        storagePath,
        updatedAt: today,
      },
    };
    const nextActivities = [
      createActivityEntry(
        `Document ready: ${docName}`,
        `Uploaded ${file.name} to your private Document Vault.`,
        'document'
      ),
      ...latestData.activities.slice(0, 24),
    ];

    try {
      await queueStudentDataSave(userId, {
        ...latestData,
        documents: nextDocuments,
        activities: nextActivities,
      });
    } catch (saveError) {
      try {
        const { error: cleanupError } = await storage.remove([storagePath]);
        if (cleanupError) throw cleanupError;
      } catch (cleanupError) {
        throw new Error(
          `Student data could not be saved: ${getErrorMessage(saveError)} The uploaded private file could not be removed: ${getErrorMessage(cleanupError)}`
        );
      }
      throw saveError;
    }

    setDocuments(nextDocuments);
    setActivities(nextActivities);
    setStudentDataSaveError(null);
    setToastMessage(`Uploaded ${docName} to your private Document Vault`);

    const oldStoragePath = latestData.documents[docName]?.storagePath;
    if (oldStoragePath && oldStoragePath !== storagePath) {
      try {
        const { error } = await storage.remove([oldStoragePath]);
        if (error) {
          return {
            warning: `The new file was saved, but the previous private copy could not be removed: ${error.message}`,
          };
        }
      } catch (error) {
        return {
          warning: `The new file was saved, but the previous private copy could not be removed: ${getErrorMessage(error)}`,
        };
      }
    }

    return {};
  };

  const handleOpenDocument = async (record: DocumentRecord): Promise<void> => {
    if (!supabase || !session || !record.storagePath) {
      throw new Error('This document does not have a stored file.');
    }

    const userId = session.user.id;
    if (!record.storagePath.startsWith(`${userId}/`)) {
      throw new Error('This document does not belong to your account.');
    }

    const { data, error } = await supabase.storage
      .from(STUDENT_DOCUMENTS_BUCKET)
      .createSignedUrl(record.storagePath, 60, { download: record.fileName || true });
    if (error) throw error;

    const link = document.createElement('a');
    link.href = data.signedUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.append(link);
    link.click();
    link.remove();
  };

  const handleRemoveUploadedDocument = async (docName: string): Promise<void> => {
    if (!supabase || !session) {
      throw new Error('Sign in again to manage private documents.');
    }

    const userId = session.user.id;
    const latestData = studentDataRef.current;
    const current = latestData.documents[docName];
    if (!current?.storagePath) return;
    if (!current.storagePath.startsWith(`${userId}/`)) {
      throw new Error('This document does not belong to your account.');
    }

    const storage = supabase.storage.from(STUDENT_DOCUMENTS_BUCKET);
    const { error: removeError } = await storage.remove([current.storagePath]);
    if (removeError) throw removeError;

    const nextDocuments = {
      ...latestData.documents,
      [docName]: {
        name: docName,
        uploaded: false,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
    };
    const nextActivities = [
      createActivityEntry(
        `Removed document: ${docName}`,
        'Removed the file from your private Document Vault.',
        'document'
      ),
      ...latestData.activities.slice(0, 24),
    ];
    const nextData = {
      ...latestData,
      documents: nextDocuments,
      activities: nextActivities,
    };

    setDocuments(nextDocuments);
    setActivities(nextActivities);
    setToastMessage(`Removed ${docName} from your private Document Vault`);
    try {
      await queueStudentDataSave(userId, nextData);
      setStudentDataSaveError(null);
    } catch (error) {
      throw new Error(
        `The file was removed, but its updated record could not be saved: ${getErrorMessage(error)}`
      );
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

      {authLoading || (session && studentDataLoading) ? (
        <main
          role="status"
          className="flex min-h-[60vh] items-center justify-center px-4 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          Loading your secure student account…
        </main>
      ) : studentDataLoadError ? (
        <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
          <div
            role="alert"
            className="w-full rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
          >
            Could not load student data: {studentDataLoadError}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStudentDataLoadAttempt((attempt) => attempt + 1)}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Sign out
            </button>
          </div>
        </main>
      ) : !isAuthenticated ? (
        authMode === 'login' ? (
          <LoginView
            guard={loginGuard}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onLogin={handleLogin}
            onSwitchToRegister={() => setAuthMode('register')}
            serviceMessage={
              supabaseConfigured
                ? authError
                : 'Database is not configured. Copy .env.example to .env.local, add your Supabase project URL and anon key, and restart the app.'
            }
          />
        ) : (
          <div className="min-h-screen px-4 py-8 sm:px-6">
            <RegistrationView
              profile={profile}
              registeredAccount={registeredAccount}
              isAuthenticated={false}
              currentEmail=""
              onCompleteRegistration={handleCompleteRegistration}
              serviceMessage={
                supabaseConfigured
                  ? null
                  : 'Database is not configured. Add your Supabase project URL and anon key to .env.local, then restart the app.'
              }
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
            {studentDataSaveError && (
              <div
                role="alert"
                className="mb-5 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 sm:flex-row sm:items-center sm:justify-between dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200"
              >
                <span>Could not save your student data: {studentDataSaveError}</span>
                <button
                  type="button"
                  onClick={() => setStudentDataSaveAttempt((attempt) => attempt + 1)}
                  className="shrink-0 rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold hover:bg-rose-100 dark:border-rose-800 dark:hover:bg-rose-950"
                >
                  Retry save
                </button>
              </div>
            )}

            {activeTab === 'home' && (
              <HomeView
                profile={profile}
                isRegistered={Boolean(registeredAccount)}
                sessionEmail={session?.user.email}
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
            onUploadDocument={handleUploadDocument}
            onOpenDocument={handleOpenDocument}
            onRemoveUploadedDocument={handleRemoveUploadedDocument}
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
            isAuthenticated={isAuthenticated}
            currentEmail={session?.user.email ?? ''}
            onCompleteRegistration={handleCompleteRegistration}
            serviceMessage={
              supabaseConfigured
                ? null
                : 'Database is not configured. Add your Supabase project URL and anon key to .env.local, then restart the app.'
            }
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
