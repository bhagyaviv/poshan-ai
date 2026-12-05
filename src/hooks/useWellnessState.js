import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { DEMO_PROFILE, INITIAL_DAILY_PLAN, DEMO_HISTORY_LOGS, DEMO_COACH_MESSAGES } from '../data/demoSeedData.js';
import { adaptDailyPlan } from '../utils/adaptPlan.js';
import { getTodayDateString, getTomorrowDateString } from '../utils/dateUtils.js';
import { calculateStreaks } from '../utils/insightsUtils.js';

const STORAGE_KEYS = {
  PROFILE: 'poshanpath_profile_v1',
  PLAN: 'poshanpath_plan_v1',
  HISTORY: 'poshanpath_history_v1',
  COACH: 'poshanpath_coach_v1',
  DIFF: 'poshanpath_last_diff_v1',
  LANG: 'poshanpath_lang_v1',
  CHECKIN_TODAY: 'poshanpath_checkin_today_v1'
};

export function useWellnessState() {
  const [profile, setProfile] = useLocalStorage(STORAGE_KEYS.PROFILE, DEMO_PROFILE);
  const [currentPlan, setCurrentPlan] = useLocalStorage(STORAGE_KEYS.PLAN, INITIAL_DAILY_PLAN);
  const [historyLogs, setHistoryLogs] = useLocalStorage(STORAGE_KEYS.HISTORY, DEMO_HISTORY_LOGS);
  const [coachMessages, setCoachMessages] = useLocalStorage(STORAGE_KEYS.COACH, DEMO_COACH_MESSAGES);
  const [lastAdaptationDiff, setLastAdaptationDiff] = useLocalStorage(STORAGE_KEYS.DIFF, null);
  const [language, setLanguage] = useLocalStorage(STORAGE_KEYS.LANG, 'en');
  
  // Today's live check-in responses: { [goalId]: { status: 'done'|'partial'|'not_done', reason: string, note: string } }
  const [todayCheckIn, setTodayCheckIn] = useLocalStorage(STORAGE_KEYS.CHECKIN_TODAY, {});

  // Check if today already has a submitted log
  const todayStr = getTodayDateString();
  const todaySubmittedLog = historyLogs.find((log) => log.date === todayStr);

  // Update a single goal status in today's active check-in
  const setGoalFeedback = useCallback((goalId, status, reason = '', note = '') => {
    setTodayCheckIn((prev) => ({
      ...prev,
      [goalId]: { status, reason, note }
    }));
  }, [setTodayCheckIn]);

  // Submit Evening Check-in & run deterministic adaptation
  const submitEveningCheckIn = useCallback((customResponses = null, generalNotes = '') => {
    const responses = customResponses || todayCheckIn;
    const goals = currentPlan.goals || [];
    
    // Calculate completion metrics
    let totalScore = 0;
    goals.forEach((g) => {
      const resp = responses[g.id];
      if (resp) {
        if (resp.status === 'done') totalScore += 1;
        else if (resp.status === 'partial') totalScore += 0.5;
      }
    });

    const completionRate = goals.length > 0 ? Math.round((totalScore / goals.length) * 100) : 0;
    const { currentStreak } = calculateStreaks(historyLogs);

    // Run deterministic adaptation
    const { adaptedPlan, diffs, summaryMessage, hasChanges } = adaptDailyPlan({
      currentPlan,
      checkInResponses: responses,
      profile,
      consecutiveCompletions: currentStreak
    });

    // Create / Update today's record in history
    const newLog = {
      date: todayStr,
      isSampleData: false,
      completionRate,
      completedGoals: Math.round(totalScore),
      totalGoals: goals.length,
      notes: generalNotes,
      checkIns: responses,
      submittedAt: new Date().toISOString()
    };

    setHistoryLogs((prev) => {
      const filtered = prev.filter((item) => item.date !== todayStr);
      return [newLog, ...filtered];
    });

    // Save tomorrow's adapted plan and the visual diff record
    setCurrentPlan(adaptedPlan);
    setLastAdaptationDiff({
      date: todayStr,
      diffs,
      summaryMessage,
      hasChanges,
      timestamp: Date.now()
    });

    return { diffs, summaryMessage, hasChanges };
  }, [currentPlan, todayCheckIn, profile, historyLogs, todayStr, setHistoryLogs, setCurrentPlan, setLastAdaptationDiff]);

  // Replace a meal in today's plan immediately
  const replaceMealInPlan = useCallback((slot, newMeal) => {
    setCurrentPlan((prev) => {
      const updatedGoals = (prev.goals || []).map((goal) => {
        if (goal.category === 'meal' && goal.mealSlot === slot) {
          return {
            ...goal,
            title: `${slot.toUpperCase()}: ${newMeal.name}`,
            description: `${newMeal.prepNotes} (${newMeal.budgetTier} • ${newMeal.regionalOrigin})`,
            mealId: newMeal.id,
            whyItFits: newMeal.whyItFitsBalancedPlate,
            adapted: true
          };
        }
        return goal;
      });

      return {
        ...prev,
        goals: updatedGoals,
        lastAdaptedAt: new Date().toISOString()
      };
    });
  }, [setCurrentPlan]);

  // "Simulate a busy day" demo winner shortcut
  const simulateBusyDay = useCallback(() => {
    const goals = currentPlan.goals || [];
    const simulatedResponses = {};

    goals.forEach((g) => {
      if (g.category === 'movement') {
        // Missed walk due to busy schedule
        simulatedResponses[g.id] = {
          status: 'not_done',
          reason: 'busy',
          note: 'Full day of continuous back-to-back classes & meetings'
        };
      } else if (g.category === 'sleep') {
        // Partial sleep
        simulatedResponses[g.id] = {
          status: 'partial',
          reason: 'busy',
          note: 'Stayed up 40 mins finishing project deck'
        };
      } else {
        simulatedResponses[g.id] = {
          status: 'done',
          reason: '',
          note: ''
        };
      }
    });

    setTodayCheckIn(simulatedResponses);
    return simulatedResponses;
  }, [currentPlan, setTodayCheckIn]);

  // Load clean demo state with 10 days history
  const loadDemoData = useCallback(() => {
    setProfile(DEMO_PROFILE);
    setCurrentPlan(INITIAL_DAILY_PLAN);
    setHistoryLogs(DEMO_HISTORY_LOGS);
    setCoachMessages(DEMO_COACH_MESSAGES);
    setLastAdaptationDiff(null);
    setTodayCheckIn({});
  }, [setProfile, setCurrentPlan, setHistoryLogs, setCoachMessages, setLastAdaptationDiff, setTodayCheckIn]);

  // Reset all data back to fresh onboarding state
  const resetDemo = useCallback(() => {
    const freshProfile = {
      isDemoProfile: false,
      displayName: "Guest User",
      ageRange: "18-24",
      dietaryPreference: "veg",
      allergies: [],
      foodBudgetTier: "₹",
      scheduleType: "student_hostel",
      activityLevel: "moderate",
      preferredHabits: ["Drink 1 glass water upon waking"],
      sleepTarget: "11:00 PM",
      onboardingCompleted: false
    };
    setProfile(freshProfile);
    setCurrentPlan(INITIAL_DAILY_PLAN);
    setHistoryLogs([]);
    setCoachMessages([
      {
        id: "msg_init",
        sender: "coach",
        text: "Namaste! 🙏 Welcome to PoshanPath AI. Complete your 1-minute profile or explore meals to get started!",
        timestamp: Date.now()
      }
    ]);
    setLastAdaptationDiff(null);
    setTodayCheckIn({});
  }, [setProfile, setCurrentPlan, setHistoryLogs, setCoachMessages, setLastAdaptationDiff, setTodayCheckIn]);

  return {
    profile,
    setProfile,
    currentPlan,
    setCurrentPlan,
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
  };
}
