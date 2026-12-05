import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Utensils, 
  Compass, 
  AlertCircle, 
  TrendingUp, 
  HeartHandshake,
  Bot,
  Zap,
  Info
} from 'lucide-react';
import { ProgressRing } from '../components/Common/ProgressRing.jsx';
import { Badge } from '../components/Common/Badge.jsx';
import { calculateConsistencyScore, calculateStreaks } from '../utils/insightsUtils.js';
import { formatDateLabel } from '../utils/dateUtils.js';

export function Dashboard({
  profile,
  currentPlan,
  historyLogs = [],
  lastAdaptationDiff,
  todayCheckIn = {},
  todaySubmittedLog,
  onOpenCheckIn,
  onSimulateBusyDay,
  onOpenDiffModal,
  onNavigateTab,
  onQuickGoalFeedback
}) {
  const consistencyScore = calculateConsistencyScore(historyLogs);
  const { currentStreak, longestStreak } = calculateStreaks(historyLogs);
  const goals = currentPlan.goals || [];

  // Count today's completed goals
  let completedTodayCount = 0;
  goals.forEach((g) => {
    const feedback = todayCheckIn[g.id];
    if (feedback && feedback.status === 'done') completedTodayCount += 1;
    else if (feedback && feedback.status === 'partial') completedTodayCount += 0.5;
  });
  const todayProgressPercent = goals.length > 0 ? (completedTodayCount / goals.length) * 100 : 0;

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-fade-slide-up">
      {/* Top Welcome & Impact Banner */}
      <div className="bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 text-white rounded-3xl p-6 sm:p-8 shadow-elevated relative overflow-hidden">
        {/* Subtle decorative background circle */}
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-mint-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-mint-400/20 text-mint-300 text-xs font-bold border border-mint-400/30">
                🌱 PoshanPath Wellness
              </span>
              {profile.isDemoProfile && (
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white/90 text-[11px] font-semibold border border-white/20">
                  Demo Student Profile (Seeded)
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Namaste, {profile.displayName || 'Friend'}!
            </h2>
            <p className="text-xs sm:text-sm text-forest-100/90 leading-relaxed">
              "A coach that doesn't just give a plan — it listens to why you missed goals and rebuilds tomorrow's plan to fit your real life."
            </p>
          </div>

          {/* Quick Metrics Capsule */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 self-start md:self-auto">
            <ProgressRing 
              radius={38} 
              stroke={5} 
              progress={todayProgressPercent} 
              color="#34D399" 
            />
            <div>
              <span className="text-xs text-forest-200 block font-medium">Today's Progress</span>
              <span className="text-lg font-black text-white block">
                {Math.round(completedTodayCount)} / {goals.length} Goals
              </span>
              <span className="text-[11px] text-mint-300 font-semibold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-current" />
                {currentStreak} Day Consistency Streak
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Quick-Action Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Action 1: Evening Check-In */}
        <button
          onClick={onOpenCheckIn}
          id="dash-evening-checkin-btn"
          className="p-4 bg-white hover:bg-forest-50/50 rounded-2xl border border-charcoal-200/80 shadow-soft transition-all text-left group flex flex-col justify-between active:scale-95"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-forest-900 text-mint-400 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            {todaySubmittedLog && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest-100 text-forest-900">
                Submitted
              </span>
            )}
          </div>
          <div>
            <span className="text-xs font-extrabold text-charcoal-900 block group-hover:text-forest-900">
              {todaySubmittedLog ? 'Edit Today’s Check-in' : 'Evening Check-in'}
            </span>
            <span className="text-[11px] text-charcoal-500 block mt-0.5">
              Reflect & trigger replan
            </span>
          </div>
        </button>

        {/* Action 2: Simulate Busy Day (DEMO WINNER FEATURE) */}
        <button
          onClick={onSimulateBusyDay}
          id="dash-simulate-busy-btn"
          className="p-4 bg-gradient-to-br from-amber-50 to-amber-100/60 hover:from-amber-100 hover:to-amber-200/60 rounded-2xl border border-amber-300 shadow-soft transition-all text-left group flex flex-col justify-between active:scale-95"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-amber-500 text-white group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-amber-200 text-amber-900 uppercase">
              Demo Fast-Track
            </span>
          </div>
          <div>
            <span className="text-xs font-extrabold text-amber-950 block">
              Simulate Busy Day
            </span>
            <span className="text-[11px] text-amber-800 block mt-0.5">
              Missed walk + Busy reason
            </span>
          </div>
        </button>

        {/* Action 3: Meal Planner */}
        <button
          onClick={() => onNavigateTab('mealPlanner')}
          id="dash-explore-meals-btn"
          className="p-4 bg-white hover:bg-cream-100 rounded-2xl border border-charcoal-200/80 shadow-soft transition-all text-left group flex flex-col justify-between active:scale-95"
        >
          <div className="p-2 rounded-xl bg-cream-200 text-forest-800 w-fit mb-2 group-hover:scale-110 transition-transform">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-charcoal-900 block group-hover:text-forest-900">
              Indian Meal Planner
            </span>
            <span className="text-[11px] text-charcoal-500 block mt-0.5">
              42 regional dishes (₹/₹₹/₹₹₹)
            </span>
          </div>
        </button>

        {/* Action 4: AI Coach */}
        <button
          onClick={() => onNavigateTab('coach')}
          id="dash-ask-coach-btn"
          className="p-4 bg-white hover:bg-cream-100 rounded-2xl border border-charcoal-200/80 shadow-soft transition-all text-left group flex flex-col justify-between active:scale-95"
        >
          <div className="p-2 rounded-xl bg-forest-100 text-forest-800 w-fit mb-2 group-hover:scale-110 transition-transform">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-extrabold text-charcoal-900 block group-hover:text-forest-900">
              AI Coach Demo Mode
            </span>
            <span className="text-[11px] text-charcoal-500 block mt-0.5">
              Hostel hacks & safe habits
            </span>
          </div>
        </button>
      </div>

      {/* ADAPTATION DIFF BANNER: "Why your plan changed" */}
      {lastAdaptationDiff && lastAdaptationDiff.hasChanges && (
        <div className="bg-white rounded-3xl p-5 border-2 border-forest-300 shadow-soft animate-fade-slide-up flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-forest-900 text-mint-400 flex-shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-forest-950">
                  Why Your Plan Changed (Adaptive Replan Active)
                </h3>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-forest-100 text-forest-900">
                  {lastAdaptationDiff.diffs.length} Change{lastAdaptationDiff.diffs.length > 1 ? 's' : ''}
                </span>
              </div>
              <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">
                {lastAdaptationDiff.summaryMessage}
              </p>
            </div>
          </div>

          <button
            onClick={onOpenDiffModal}
            id="dash-view-diff-btn"
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold rounded-xl shadow-subtle whitespace-nowrap active:scale-95 transition-all"
          >
            <span>Compare Before vs After</span>
            <ArrowRight className="w-3.5 h-3.5 text-mint-400" />
          </button>
        </div>
      )}

      {/* 2-Column Grid: Impact Snapshot + Today's Plan Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (1/3): Honest Impact Snapshot Card */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-charcoal-100">
              <h3 className="text-sm font-bold text-forest-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-forest-700" />
                <span>Impact Snapshot</span>
              </h3>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-charcoal-100 text-charcoal-600">
                Real Records
              </span>
            </div>

            {/* Consistency Gauge */}
            <div className="text-center py-2">
              <div className="text-4xl font-black text-forest-900 tracking-tight">
                {consistencyScore}%
              </div>
              <span className="text-xs font-bold text-charcoal-600 block mt-1">
                Consistency Score
              </span>
              <p className="text-[11px] text-charcoal-500 mt-0.5">
                Derived directly from {historyLogs.length} verified check-in days
              </p>
            </div>

            {/* Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-charcoal-100">
              <div className="p-3 bg-cream-50 rounded-2xl text-center">
                <span className="text-lg font-black text-forest-900 block">
                  {currentStreak} Days
                </span>
                <span className="text-[10px] font-semibold text-charcoal-600 uppercase">
                  Active Streak
                </span>
              </div>
              <div className="p-3 bg-cream-50 rounded-2xl text-center">
                <span className="text-lg font-black text-charcoal-800 block">
                  {longestStreak} Days
                </span>
                <span className="text-[10px] font-semibold text-charcoal-600 uppercase">
                  Best Streak
                </span>
              </div>
            </div>

            {/* Realistic Habit Safety Note */}
            <div className="p-3 bg-forest-50/70 rounded-2xl border border-forest-100 text-xs text-charcoal-700 space-y-1">
              <span className="font-bold text-forest-950 flex items-center gap-1.5">
                <HeartHandshake className="w-3.5 h-3.5 text-forest-700" />
                No Shaming, Only Pacing
              </span>
              <p className="text-[11px] text-charcoal-600 leading-relaxed">
                We never punish missed days with extreme penalties. Goals flex automatically to preserve mental momentum.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column (2/3): Today's Schedule Overview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-charcoal-100">
              <div>
                <h3 className="text-base font-extrabold text-charcoal-900">
                  Today's Active Schedule
                </h3>
                <p className="text-xs text-charcoal-500">
                  {formatDateLabel(currentPlan.date)} • Tap status to mark progress
                </p>
              </div>

              <button
                onClick={() => onNavigateTab('dailyPlan')}
                className="text-xs font-bold text-forest-800 hover:text-forest-950 flex items-center gap-1 self-start sm:self-auto"
              >
                <span>View Full Plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* List of Goals */}
            <div className="space-y-3">
              {goals.map((goal) => {
                const feedback = todayCheckIn[goal.id] || { status: 'pending' };
                const isDone = feedback.status === 'done';
                const isPartial = feedback.status === 'partial';
                const isNotDone = feedback.status === 'not_done';

                return (
                  <div
                    key={goal.id}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isDone
                        ? 'bg-forest-50/50 border-forest-200'
                        : isPartial
                        ? 'bg-amber-50/50 border-amber-200'
                        : isNotDone
                        ? 'bg-coral-50/50 border-coral-200'
                        : 'bg-cream-50/40 border-charcoal-200/70 hover:border-charcoal-300'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.2 rounded-md bg-white border border-charcoal-200 text-charcoal-700">
                          {goal.category}
                        </span>
                        {goal.adapted && (
                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-mint-100 text-forest-900 border border-mint-200">
                            Adapted
                          </span>
                        )}
                        {goal.targetTime && (
                          <span className="text-[10px] text-charcoal-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {goal.targetTime}
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs font-bold text-charcoal-900">
                        {goal.title}
                      </h4>
                      <p className="text-[11px] text-charcoal-500 line-clamp-1">
                        {goal.description}
                      </p>
                    </div>

                    {/* Quick status actions */}
                    <div className="flex items-center gap-1.5 self-end sm:self-center bg-white p-1 rounded-xl border border-charcoal-200 shadow-subtle">
                      <button
                        onClick={() => onQuickGoalFeedback(goal.id, isDone ? 'pending' : 'done')}
                        title="Mark Done"
                        className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                          isDone 
                            ? 'bg-mint-400 text-forest-950 shadow-sm' 
                            : 'text-charcoal-500 hover:bg-charcoal-100'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onQuickGoalFeedback(goal.id, isPartial ? 'pending' : 'partial', 'busy')}
                        title="Mark Partial"
                        className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                          isPartial 
                            ? 'bg-amber-300 text-amber-950 shadow-sm' 
                            : 'text-charcoal-500 hover:bg-charcoal-100'
                        }`}
                      >
                        <Clock className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
