/**
 * Analytical utilities for streaks, consistency score, and honest data-driven insights.
 */

export function calculateConsistencyScore(historyLogs = []) {
  if (!historyLogs || historyLogs.length === 0) return 0;
  const total = historyLogs.reduce((acc, log) => acc + (log.completionRate || 0), 0);
  return Math.round(total / historyLogs.length);
}

export function calculateStreaks(historyLogs = []) {
  if (!historyLogs || historyLogs.length === 0) return { currentStreak: 0, longestStreak: 0 };

  // Sort logs by date ascending
  const sorted = [...historyLogs].sort((a, b) => (a.date > b.date ? 1 : -1));

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  sorted.forEach((log) => {
    // Treat completionRate >= 70% as a successful consistent day
    if ((log.completionRate || 0) >= 70) {
      tempStreak += 1;
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
      }
    } else {
      tempStreak = 0;
    }
  });

  currentStreak = tempStreak;
  return { currentStreak, longestStreak };
}

export function getCategoryBreakdown(historyLogs = []) {
  if (!historyLogs || historyLogs.length === 0) return [];

  const counts = {
    meals: { total: 0, done: 0, label: "Meals" },
    movement: { total: 0, done: 0, label: "Movement" },
    hydration: { total: 0, done: 0, label: "Hydration" },
    sleep: { total: 0, done: 0, label: "Sleep" },
    habit: { total: 0, done: 0, label: "Micro-Habits" }
  };

  historyLogs.forEach((log) => {
    if (!log.checkIns) return;
    Object.entries(log.checkIns).forEach(([key, val]) => {
      let cat = 'habit';
      if (key.includes('meal')) cat = 'meals';
      else if (key.includes('movement') || key.includes('walk')) cat = 'movement';
      else if (key.includes('hydration') || key.includes('water')) cat = 'hydration';
      else if (key.includes('sleep') || key.includes('rest')) cat = 'sleep';

      if (counts[cat]) {
        counts[cat].total += 1;
        if (val.status === 'done') counts[cat].done += 1;
        else if (val.status === 'partial') counts[cat].done += 0.5;
      }
    });
  });

  return Object.values(counts).map((c) => ({
    name: c.label,
    completionRate: c.total > 0 ? Math.round((c.done / c.total) * 100) : 0,
    total: c.total,
    completed: Math.round(c.done)
  }));
}

export function generateDataDrivenInsights(historyLogs = []) {
  if (!historyLogs || historyLogs.length === 0) {
    return [
      {
        id: 'ins_empty',
        title: "Building your baseline",
        description: "Submit your first evening check-in to generate personalized behavioral insights.",
        type: 'neutral'
      }
    ];
  }

  const insights = [];

  // 1. Consistency trend
  const avg = calculateConsistencyScore(historyLogs);
  if (avg >= 80) {
    insights.push({
      id: 'ins_consistency_high',
      title: "Strong High-Consistency Rhythm",
      description: `Your average habit adherence is ${avg}%. You sustain strong momentum across consecutive days.`,
      type: 'positive'
    });
  } else if (avg >= 60) {
    insights.push({
      id: 'ins_consistency_steady',
      title: "Steady Habit Formation",
      description: `Your overall consistency is ${avg}%. Small 10-minute micro-habits help bridge demanding days.`,
      type: 'positive'
    });
  }

  // 2. Identify common miss reasons from actual check-in data
  const reasonCounts = {};
  historyLogs.forEach((log) => {
    if (!log.checkIns) return;
    Object.values(log.checkIns).forEach((chk) => {
      if (chk.reason) {
        reasonCounts[chk.reason] = (reasonCounts[chk.reason] || 0) + 1;
      }
    });
  });

  const sortedReasons = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1]);
  if (sortedReasons.length > 0) {
    const topReason = sortedReasons[0][0];
    const topCount = sortedReasons[0][1];

    if (topReason === 'busy' || topReason === 'limited_time') {
      insights.push({
        id: 'ins_time_crunch',
        title: "Schedule Compression Pattern",
        description: `"Busy schedule / Limited time" was noted ${topCount} times. The adaptive engine's 7-min movement snack is your highest-yield strategy.`,
        type: 'actionable'
      });
    } else if (topReason === 'food_unavailable') {
      insights.push({
        id: 'ins_food_hostel',
        title: "Hostel Pantry Availability",
        description: `"Food unavailable" caused missed snack/meal goals ${topCount} times. Keeping roasted chana or sattu in your room directly resolves this gap.`,
        type: 'actionable'
      });
    } else if (topReason === 'forgot') {
      insights.push({
        id: 'ins_habit_anchoring',
        title: "Cue-Triggered Anchor Effect",
        description: `"Forgot" occurred ${topCount} times. Anchoring habits to morning chai or phone charging significantly raises completion rates.`,
        type: 'actionable'
      });
    }
  }

  // 3. Movement vs Sleep correlations (only if data exists)
  const categoryStats = getCategoryBreakdown(historyLogs);
  const hydrationStat = categoryStats.find((c) => c.name === 'Hydration');
  if (hydrationStat && hydrationStat.completionRate >= 80) {
    insights.push({
      id: 'ins_hydration_win',
      title: "Anchor Habit: Hydration",
      description: `Hydration is your most consistent anchor at ${hydrationStat.completionRate}%, serving as a reliable foundation for daily energy.`,
      type: 'positive'
    });
  }

  return insights;
}
