import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ApplicationsView } from './components/ApplicationsView';
import { BenefitDrawer } from './components/BenefitDrawer';
import { DiscoverView, SortOption } from './components/DiscoverView';
import { EligibilityView } from './components/EligibilityView';
import { GuidesView } from './components/GuidesView';
import { Header, NavTab } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { SavedView } from './components/SavedView';
import { SplashScreen } from './components/SplashScreen';
import {
  BENEFITS_DATA,
  DEFAULT_STUDENT_PROFILE,
  INITIAL_APPLICATIONS,
} from './data/benefits';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  Benefit,
  BenefitApplication,
  BenefitCategory,
  EligibilityResult,
  StudentProfile,
} from './types/benefits';
import { evaluateEligibility } from './utils/eligibility';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('discover');
  const [isDark, setIsDark] = useLocalStorage<boolean>('eduvia_dark_mode', false);
  const [profile, setProfile] = useLocalStorage<StudentProfile>(
    'eduvia_student_profile',
    DEFAULT_STUDENT_PROFILE
  );
  const [savedIds, setSavedIds] = useLocalStorage<string[]>('eduvia_saved_ids', [
    'first-gen-success-grant',
    'stem-laptop-tech-equity',
  ]);
  const [applications, setApplications] = useLocalStorage<BenefitApplication[]>(
    'eduvia_applications',
    INITIAL_APPLICATIONS
  );

  // Discover filters
  const [searchQuery, setSearchQuery] = useState('');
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

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      setToastMessage(exists ? 'Removed from saved benefits' : 'Saved to your shortlist');
      return next;
    });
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
    }
    setSelectedBenefit(null);
  };

  const handleWithdrawApplication = (applicationId: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== applicationId));
    setToastMessage('Application removed from tracker');
  };

  const eligibleList = BENEFITS_DATA.filter(
    (b) => eligibilityMap.get(b.id)?.status === 'eligible'
  );
  const likelyList = BENEFITS_DATA.filter(
    (b) => eligibilityMap.get(b.id)?.status === 'likely'
  );
  const estimatedAnnualTotal = eligibleList.reduce((sum, b) => sum + b.estimatedValue, 0);
  const savedBenefits = BENEFITS_DATA.filter((b) => savedIds.includes(b.id));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {showSplash && (
        <SplashScreen
          studentName={profile.name}
          onFinish={() => setShowSplash(false)}
        />
      )}

      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        savedCount={savedIds.length}
        applicationsCount={applications.length}
        profile={profile}
      />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 md:pb-12 lg:px-8">
        {activeTab === 'discover' && (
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
            onlyEligible={onlyEligible}
            onToggleOnlyEligible={() => setOnlyEligible((prev) => !prev)}
            sortBy={sortBy}
            onChangeSort={setSortBy}
            onToggleSave={toggleSave}
            onOpenBenefit={setSelectedBenefit}
            onOpenEligibility={() => setActiveTab('eligibility')}
            onOpenApplications={() => setActiveTab('applications')}
          />
        )}

        {activeTab === 'eligibility' && (
          <EligibilityView
            profile={profile}
            onChangeProfile={setProfile}
            eligibleCount={eligibleList.length}
            likelyCount={likelyList.length}
            estimatedAnnualTotal={estimatedAnnualTotal}
            onViewMatchedBenefits={() => {
              setOnlyEligible(true);
              setActiveTab('discover');
            }}
          />
        )}

        {activeTab === 'applications' && (
          <ApplicationsView
            applications={applications}
            benefits={BENEFITS_DATA}
            onOpenBenefit={setSelectedBenefit}
            onWithdrawApplication={handleWithdrawApplication}
            onExploreBenefits={() => setActiveTab('discover')}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            savedBenefits={savedBenefits}
            eligibilityMap={eligibilityMap}
            applicationsMap={applicationsMap}
            onToggleSave={toggleSave}
            onOpenBenefit={setSelectedBenefit}
            onExploreBenefits={() => setActiveTab('discover')}
          />
        )}

        {activeTab === 'guides' && <GuidesView />}
      </main>

      <MobileNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        savedCount={savedIds.length}
        applicationsCount={applications.length}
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
