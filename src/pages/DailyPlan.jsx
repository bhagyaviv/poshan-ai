import React from 'react';
import { 
  Calendar, 
  Sparkles, 
  Check, 
  Clock, 
  X, 
  AlertCircle, 
  ArrowRight, 
  CheckCircle2, 
  Info,
  Lightbulb,
  Zap,
  RotateCcw
} from 'lucide-react';
import { formatDateLabel } from '../utils/dateUtils.js';

export function DailyPlan({
  currentPlan,
  todayCheckIn = {},
  todaySubmittedLog,
  lastAdaptationDiff,
  onOpenCheckIn,
  onSimulateBusyDay,
  onOpenDiffModal,
  onQuickGoalFeedback,
  onNavigateTab
}) {
  const goals = currentPlan.goals || [];

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-fade-slide-up">
      {/* Top Header & Context */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
              Personalized Plan
            </span>
            <span className="text-xs font-semibold text-charcoal-500">
              {formatDateLabel(currentPlan.date)}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-forest-950">
            My Daily Plan & Micro-Habits
          </h2>
          <p className="text-xs text-charcoal-600 mt-1 max-w-xl leading-relaxed">
            Every goal adapts dynamically to your real life. Missed a walk or mess was closed? Submit check-in to re-balance tomorrow automatically.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onSimulateBusyDay}
            id="plan-simulate-busy-btn"
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold transition-all shadow-subtle active:scale-95"
          >
            <Zap className="w-4 h-4 text-amber-600" />
            <span>Simulate Busy Day</span>
          </button>

          <button
            onClick={onOpenCheckIn}
            id="plan-evening-checkin-btn"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold transition-all shadow-soft active:scale-95"
          >
            <CheckCircle2 className="w-4 h-4 text-mint-400" />
            <span>{todaySubmittedLog ? 'Edit Check-in' : 'Evening Check-in'}</span>
          </button>
        </div>
      </div>

      {/* "Why your plan changed" Diff Card */}
      {lastAdaptationDiff && lastAdaptationDiff.hasChanges && (
        <div className="bg-gradient-to-r from-forest-50 via-mint-50/40 to-white rounded-3xl p-5 border border-forest-200 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-forest-900 text-mint-400 flex-shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-forest-950 block">
                Plan Adapted Based on Evening Check-in
              </span>
              <p className="text-xs text-charcoal-700 mt-0.5 leading-relaxed">
                {lastAdaptationDiff.summaryMessage}
              </p>
            </div>
          </div>
          <button
            onClick={onOpenDiffModal}
            className="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-forest-100/60 border border-forest-300 text-forest-900 text-xs font-bold rounded-xl transition-all self-start sm:self-auto shadow-subtle"
          >
            <span>View Before vs After</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Goal Cards Grid */}
      <div className="space-y-4">
        {goals.map((goal, index) => {
          const feedback = todayCheckIn[goal.id] || { status: 'pending' };
          const isDone = feedback.status === 'done';
          const isPartial = feedback.status === 'partial';
          const isNotDone = feedback.status === 'not_done';

          return (
            <div
              key={goal.id}
              className={`p-5 rounded-3xl border transition-all bg-white shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                isDone
                  ? 'border-forest-300 ring-1 ring-forest-200'
                  : isPartial
                  ? 'border-amber-300 ring-1 ring-amber-200'
                  : isNotDone
                  ? 'border-coral-300 ring-1 ring-coral-200'
                  : 'border-charcoal-100 hover:border-charcoal-300'
              }`}
            >
              {/* Left Details */}
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-cream-200 text-charcoal-800">
                    {goal.category}
                  </span>
                  {goal.adapted && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-mint-100 text-forest-900 border border-mint-200 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-forest-700" />
                      Adapted to schedule
                    </span>
                  )}
                  {goal.targetTime && (
                    <span className="text-xs font-semibold text-charcoal-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {goal.targetTime}
                    </span>
                  )}
                  {goal.targetMinutes && (
                    <span className="text-xs font-semibold text-forest-800 bg-forest-50 px-2 py-0.5 rounded-full">
                      {goal.targetMinutes} mins
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-charcoal-900">
                    {goal.title}
                  </h3>
                  <p className="text-xs text-charcoal-600 mt-0.5 leading-relaxed">
                    {goal.description}
                  </p>
                </div>

                {/* Qualitative Balanced Plate Note for Meals */}
                {goal.whyItFits && (
                  <p className="text-[11px] text-forest-900 bg-forest-50/70 p-2.5 rounded-xl border border-forest-100 leading-relaxed">
                    <strong>Balanced Plate:</strong> {goal.whyItFits}
                  </p>
                )}

                {/* Habit Anchoring Cue */}
                {goal.habitCue && (
                  <p className="text-[11px] text-charcoal-600 bg-cream-100/60 p-2 rounded-xl flex items-center gap-1.5 font-medium">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                    <span>{goal.habitCue}</span>
                  </p>
                )}

                {/* Reason Tag if marked incomplete */}
                {feedback.reason && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-coral-700 bg-coral-50 px-2.5 py-1 rounded-xl border border-coral-200">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Reported: {feedback.reason.replace('_', ' ')}</span>
                    {feedback.note && <span className="text-charcoal-500 font-normal">({feedback.note})</span>}
                  </div>
                )}
              </div>

              {/* Right: Done / Partial / Not Done Toggle Buttons */}
              <div className="flex items-center gap-1.5 self-start md:self-center bg-cream-100/80 p-1.5 rounded-2xl border border-charcoal-200 shadow-subtle flex-shrink-0">
                <button
                  onClick={() => onQuickGoalFeedback(goal.id, isDone ? 'pending' : 'done')}
                  id={`goal-btn-done-${goal.id}`}
                  className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isDone
                      ? 'bg-mint-400 text-forest-950 shadow-sm'
                      : 'text-charcoal-600 hover:bg-white'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Done</span>
                </button>

                <button
                  onClick={() => onQuickGoalFeedback(goal.id, isPartial ? 'pending' : 'partial', 'busy')}
                  id={`goal-btn-partial-${goal.id}`}
                  className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isPartial
                      ? 'bg-amber-300 text-amber-950 shadow-sm'
                      : 'text-charcoal-600 hover:bg-white'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Partial</span>
                </button>

                <button
                  onClick={() => onQuickGoalFeedback(goal.id, isNotDone ? 'pending' : 'not_done', 'busy')}
                  id={`goal-btn-notdone-${goal.id}`}
                  className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isNotDone
                      ? 'bg-coral-400 text-white shadow-sm'
                      : 'text-charcoal-600 hover:bg-white'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Not Done</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
