import React, { useState } from 'react';
import { 
  CheckSquare, 
  Flame, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  X, 
  AlertCircle,
  Lightbulb
} from 'lucide-react';
import { calculateStreaks } from '../utils/insightsUtils.js';
import { formatDateLabel } from '../utils/dateUtils.js';

export function HabitTracker({
  currentPlan,
  todayCheckIn = {},
  historyLogs = [],
  onQuickGoalFeedback,
  onOpenCheckIn
}) {
  const { currentStreak, longestStreak } = calculateStreaks(historyLogs);
  const goals = currentPlan.goals || [];
  const [selectedHistoryDate, setSelectedHistoryDate] = useState(null);

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-fade-slide-up">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
              Daily Consistency
            </span>
            <span className="text-xs font-semibold text-charcoal-500">
              Micro-Habits & Rhythms
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-forest-950">
            Habit Tracker & Historical Logs
          </h2>
          <p className="text-xs text-charcoal-600 mt-1 max-w-xl leading-relaxed">
            Streaks are computed honestly from your submitted daily logs. Missed a habit? It anchors to an existing routine tomorrow so you bounce back easily.
          </p>
        </div>

        {/* Streak Counters */}
        <div className="flex items-center gap-3">
          <div className="p-3.5 bg-forest-50 border border-forest-200 rounded-2xl flex items-center gap-3">
            <div className="p-2 rounded-xl bg-forest-900 text-mint-400">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="text-lg font-black text-forest-950 block leading-tight">
                {currentStreak} Days
              </span>
              <span className="text-[11px] font-bold text-forest-800 uppercase tracking-tight">
                Current Streak
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-cream-100 border border-cream-300 rounded-2xl flex items-center gap-3">
            <div>
              <span className="text-lg font-black text-charcoal-800 block leading-tight">
                {longestStreak} Days
              </span>
              <span className="text-[11px] font-bold text-charcoal-600 uppercase tracking-tight">
                Longest Streak
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Checklist */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-charcoal-100">
          <div>
            <h3 className="text-base font-extrabold text-charcoal-900">
              Today's Micro-Habit Checklist
            </h3>
            <p className="text-xs text-charcoal-500">
              Tap Done, Partial, or Not Done to record your progress
            </p>
          </div>
          <button
            onClick={onOpenCheckIn}
            className="text-xs font-bold px-3 py-1.5 rounded-xl bg-forest-900 text-white hover:bg-forest-800 transition-all shadow-subtle"
          >
            Review & Replan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {goals.map((goal) => {
            const feedback = todayCheckIn[goal.id] || { status: 'pending' };
            const isDone = feedback.status === 'done';
            const isPartial = feedback.status === 'partial';
            const isNotDone = feedback.status === 'not_done';

            return (
              <div
                key={goal.id}
                className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                  isDone 
                    ? 'bg-forest-50/50 border-forest-200' 
                    : isPartial
                    ? 'bg-amber-50/50 border-amber-200'
                    : isNotDone
                    ? 'bg-coral-50/50 border-coral-200'
                    : 'bg-cream-50/30 border-charcoal-200 hover:border-charcoal-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.2 rounded-md bg-white border border-charcoal-200 text-charcoal-700">
                      {goal.category}
                    </span>
                    {goal.adapted && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-mint-100 text-forest-900 border border-mint-200">
                        Adapted
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-extrabold text-charcoal-900">
                    {goal.title}
                  </h4>
                  {goal.habitCue && (
                    <p className="text-[11px] text-charcoal-600 flex items-center gap-1 font-medium">
                      <Lightbulb className="w-3 h-3 text-amber-500 flex-shrink-0" />
                      <span>{goal.habitCue}</span>
                    </p>
                  )}
                  {feedback.reason && (
                    <span className="text-[10px] font-semibold text-coral-700 block">
                      Miss reason: {feedback.reason.replace('_', ' ')}
                    </span>
                  )}
                </div>

                {/* Status Toggles */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-charcoal-200 shadow-subtle flex-shrink-0">
                  <button
                    onClick={() => onQuickGoalFeedback(goal.id, isDone ? 'pending' : 'done')}
                    title="Done"
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                      isDone ? 'bg-mint-400 text-forest-950' : 'text-charcoal-500 hover:bg-charcoal-100'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onQuickGoalFeedback(goal.id, isPartial ? 'pending' : 'partial', 'busy')}
                    title="Partial"
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                      isPartial ? 'bg-amber-300 text-amber-950' : 'text-charcoal-500 hover:bg-charcoal-100'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onQuickGoalFeedback(goal.id, isNotDone ? 'pending' : 'not_done', 'busy')}
                    title="Not Done"
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                      isNotDone ? 'bg-coral-400 text-white' : 'text-charcoal-500 hover:bg-charcoal-100'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Historical Check-In Logs */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-charcoal-100">
          <div>
            <h3 className="text-base font-extrabold text-charcoal-900">
              Verified Daily History Logs
            </h3>
            <p className="text-xs text-charcoal-500">
              {historyLogs.length} recorded days. Sample data is transparently marked.
            </p>
          </div>
          <span className="text-xs text-charcoal-500 italic">
            * Scroll horizontally if viewing on mobile
          </span>
        </div>

        {historyLogs.length === 0 ? (
          <div className="text-center py-8 text-charcoal-400 text-xs">
            No history recorded yet. Complete an evening check-in to start your log!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-charcoal-100 text-charcoal-500 uppercase text-[10px] font-bold tracking-wider">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Data Type</th>
                  <th className="py-2.5 px-3">Adherence</th>
                  <th className="py-2.5 px-3">Goals Completed</th>
                  <th className="py-2.5 px-3">Notes / Reflections</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal-50">
                {historyLogs.map((log) => (
                  <tr key={log.date} className="hover:bg-cream-50 transition-colors">
                    <td className="py-3 px-3 font-bold text-charcoal-800 whitespace-nowrap">
                      {formatDateLabel(log.date)}
                    </td>
                    <td className="py-3 px-3">
                      {log.isSampleData ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cream-200 text-charcoal-700 border border-charcoal-200">
                          Sample data
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-mint-100 text-forest-900 border border-mint-200">
                          User verified
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-charcoal-100 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="bg-forest-800 h-1.5 rounded-full" 
                            style={{ width: `${log.completionRate}%` }}
                          />
                        </div>
                        <span className="font-extrabold text-charcoal-900">{log.completionRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-charcoal-700 whitespace-nowrap">
                      {log.completedGoals} / {log.totalGoals} goals
                    </td>
                    <td className="py-3 px-3 text-charcoal-600 max-w-xs truncate">
                      {log.notes || 'Routine completed.'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
