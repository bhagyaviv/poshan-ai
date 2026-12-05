import React, { useState } from 'react';
import { useWellnessState } from './hooks/useWellnessState.js';
import { Sidebar } from './components/Navigation/Sidebar.jsx';
import { MobileTabBar } from './components/Navigation/MobileTabBar.jsx';
import { Header } from './components/Navigation/Header.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { DailyPlan } from './pages/DailyPlan.jsx';
import { MealPlanner } from './pages/MealPlanner.jsx';
import { AICoach } from './pages/AICoach.jsx';
import { HabitTracker } from './pages/HabitTracker.jsx';
import { ProgressInsights } from './pages/ProgressInsights.jsx';
import { Profile } from './pages/Profile.jsx';
import { EveningCheckInModal } from './components/Plan/EveningCheckInModal.jsx';
import { PlanDiffModal } from './components/Plan/PlanDiffModal.jsx';
import { GuidedTour } from './components/Demo/GuidedTour.jsx';
import { ResetConfirmModal } from './components/Demo/ResetConfirmModal.jsx';
import { OnboardingModal } from './components/Onboarding/OnboardingModal.jsx';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function App() {
  const {
    profile,
    setProfile,
    currentPlan,
    historyLogs,
    coachMessages,
    setCoachMessages,
    lastAdaptationDiff,
    language,
    setLanguage,
    todayCheckIn,
    todaySubmittedLog,
    setGoalFeedback,
    submitEveningCheckIn,
    replaceMealInPlan,
    simulateBusyDay,
    loadDemoData,
    resetDemo
  } = useWellnessState();

  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Modals state
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isDiffModalOpen, setIsDiffModalOpen] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  // Quick feedback handler for goal checklist
  const handleQuickGoalFeedback = (goalId, status, reason = '', note = '') => {
    setGoalFeedback(goalId, status, reason, note);
  };

  // Simulate busy day handler (DEMO WINNER FEATURE)
  const handleSimulateBusyDay = () => {
    simulateBusyDay();
    setIsCheckInModalOpen(true);
  };

  // Check-in submission handler
  const handleSubmitCheckIn = (responses, notes) => {
    const result = submitEveningCheckIn(responses, notes);
    if (result && result.hasChanges) {
      // Auto-open diff modal so user immediately sees what changed
      setTimeout(() => setIsDiffModalOpen(true), 300);
    }
  };

  // First-run landing experience if onboarding not completed and no history
  const showLandingFirstRun = !profile.onboardingCompleted && historyLogs.length === 0;

  return (
    <div className="min-h-screen bg-cream text-charcoal flex flex-col font-sans selection:bg-mint-200 selection:text-forest-900">
      {/* First-Run Modal Banner if needed */}
      {showLandingFirstRun && (
        <div className="fixed inset-0 z-50 bg-forest-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-elevated text-center space-y-5 animate-fade-slide-up">
            <div className="w-14 h-14 bg-forest-900 text-mint-400 rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-soft">
              🌱
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-forest-700 bg-forest-50 px-2.5 py-0.5 rounded-full border border-forest-100">
                Shakti Hackathon Build
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-forest-950 mt-2">
                Welcome to PoshanPath AI
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-2 leading-relaxed">
                A wellness coach that doesn't just give a plan — it listens to why you missed it and rebuilds tomorrow's plan to fit your real life, with Indian food and Indian budgets.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => {
                  loadDemoData();
                }}
                id="firstrun-demo-btn"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-forest-900 hover:bg-forest-800 text-white rounded-2xl font-extrabold text-sm shadow-soft transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-mint-400" />
                <span>Start with Demo Profile (~10 Days History)</span>
              </button>

              <button
                onClick={() => {
                  setIsOnboardingOpen(true);
                }}
                id="firstrun-personalize-btn"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-cream-100 hover:bg-cream-200 border border-charcoal-200 text-charcoal-800 rounded-2xl font-bold text-xs transition-all"
              >
                <span>Personalize (1 min)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="pt-2 text-[11px] text-charcoal-500">
              * Frontend-only & offline-first. No backend or external cloud cookies required.
            </div>
          </div>
        </div>
      )}

      {/* Main Layout Container */}
      <div className="flex flex-1 min-h-screen">
        {/* Desktop Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          language={language}
          onResetClick={() => setIsResetConfirmOpen(true)}
        />

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
          {/* Header */}
          <Header
            language={language}
            onToggleLanguage={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            onOpenTour={() => setIsTourOpen(true)}
            onSimulateBusyDay={handleSimulateBusyDay}
            profile={profile}
            activeTab={activeTab}
          />

          {/* Page Routing */}
          <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto" role="main">
            {activeTab === 'dashboard' && (
              <Dashboard
                profile={profile}
                currentPlan={currentPlan}
                historyLogs={historyLogs}
                lastAdaptationDiff={lastAdaptationDiff}
                todayCheckIn={todayCheckIn}
                todaySubmittedLog={todaySubmittedLog}
                onOpenCheckIn={() => setIsCheckInModalOpen(true)}
                onSimulateBusyDay={handleSimulateBusyDay}
                onOpenDiffModal={() => setIsDiffModalOpen(true)}
                onNavigateTab={setActiveTab}
                onQuickGoalFeedback={handleQuickGoalFeedback}
              />
            )}

            {activeTab === 'dailyPlan' && (
              <DailyPlan
                currentPlan={currentPlan}
                todayCheckIn={todayCheckIn}
                todaySubmittedLog={todaySubmittedLog}
                lastAdaptationDiff={lastAdaptationDiff}
                onOpenCheckIn={() => setIsCheckInModalOpen(true)}
                onSimulateBusyDay={handleSimulateBusyDay}
                onOpenDiffModal={() => setIsDiffModalOpen(true)}
                onQuickGoalFeedback={handleQuickGoalFeedback}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'mealPlanner' && (
              <MealPlanner
                profile={profile}
                currentGoals={currentPlan.goals || []}
                onReplaceMealInPlan={replaceMealInPlan}
              />
            )}

            {activeTab === 'coach' && (
              <AICoach
                profile={profile}
                coachMessages={coachMessages}
                onUpdateCoachMessages={setCoachMessages}
                historyLogs={historyLogs}
              />
            )}

            {activeTab === 'habits' && (
              <HabitTracker
                currentPlan={currentPlan}
                todayCheckIn={todayCheckIn}
                historyLogs={historyLogs}
                onQuickGoalFeedback={handleQuickGoalFeedback}
                onOpenCheckIn={() => setIsCheckInModalOpen(true)}
              />
            )}

            {activeTab === 'insights' && (
              <ProgressInsights
                historyLogs={historyLogs}
              />
            )}

            {activeTab === 'profile' && (
              <Profile
                profile={profile}
                onSaveProfile={setProfile}
                onLoadDemoData={loadDemoData}
                onOpenResetConfirm={() => setIsResetConfirmOpen(true)}
              />
            )}
          </main>

          {/* Persistent Footer Disclaimer */}
          <footer className="border-t border-charcoal-100 bg-white/60 py-4 px-6 text-center text-xs text-charcoal-500 hidden md:block">
            <p>
              PoshanPath AI — Shakti Hackathon Final Round Build • Offline-First (localStorage) • AI Coach Demo Mode (Rule-Based)
            </p>
            <p className="text-[11px] text-charcoal-400 mt-0.5">
              Educational lifestyle coach. Does not diagnose or prescribe clinical treatments.
            </p>
          </footer>
        </div>
      </div>

      {/* Mobile Tab Bar (Bottom Nav) */}
      <MobileTabBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={language}
      />

      {/* Global Interactive Modals */}
      <EveningCheckInModal
        isOpen={isCheckInModalOpen}
        onClose={() => setIsCheckInModalOpen(false)}
        goals={currentPlan.goals || []}
        initialResponses={todayCheckIn}
        isAlreadySubmitted={!!todaySubmittedLog}
        onSubmitCheckIn={handleSubmitCheckIn}
      />

      <PlanDiffModal
        isOpen={isDiffModalOpen}
        onClose={() => setIsDiffModalOpen(false)}
        diffData={lastAdaptationDiff}
      />

      <GuidedTour
        isOpen={isTourOpen}
        onClose={() => setIsTourOpen(false)}
        onNavigateTab={setActiveTab}
      />

      <ResetConfirmModal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={resetDemo}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        currentProfile={profile}
        onSaveProfile={setProfile}
        onLoadDemoProfile={loadDemoData}
      />
    </div>
  );
}
