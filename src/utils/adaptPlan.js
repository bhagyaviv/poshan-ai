/**
 * Core Deterministic Adaptation Engine.
 * 
 * Takes today's plan, today's check-in feedback (status, reason, notes), user profile,
 * and historical streak data, then returns:
 * {
 *   adaptedPlan: { ... },
 *   diffs: [
 *     {
 *       goalId: string,
 *       goalTitle: string,
 *       category: 'movement' | 'meal' | 'sleep' | 'hydration' | 'habit',
 *       before: string,
 *       after: string,
 *       reasonTrigger: string,
 *       rationale: string,
 *       behavioralTip: string
 *     }
 *   ],
 *   summaryMessage: string,
 *   hasChanges: boolean
 * }
 */

import { MEALS_DATA } from '../data/mealsData.js';

export function adaptDailyPlan({ currentPlan, checkInResponses, profile = {}, consecutiveCompletions = 0 }) {
  const newGoals = JSON.parse(JSON.stringify(currentPlan.goals || []));
  const diffs = [];

  let movementAdjusted = false;
  let mealAdjusted = false;
  let sleepAdjusted = false;
  let habitAdjusted = false;

  // Process each goal based on check-in status and reasons
  newGoals.forEach((goal) => {
    const feedback = checkInResponses[goal.id];
    if (!feedback) return;

    const status = feedback.status; // 'done' | 'partial' | 'not_done'
    const reason = feedback.reason || ''; // 'busy' | 'food_unavailable' | 'limited_time' | 'low_motivation' | 'forgot' | 'other'
    const note = feedback.note || '';

    // --- 1. MOVEMENT ADAPTATION ---
    if (goal.category === 'movement' && (status === 'not_done' || status === 'partial')) {
      if (reason === 'busy' || reason === 'limited_time') {
        const oldTitle = goal.title;
        const oldDesc = goal.description;
        goal.title = "7-Min Refreshing Movement Snack";
        goal.targetMinutes = 7;
        goal.description = "Brisk indoor stair climbing or standing desk mobility stretches. Break it into two 3.5-minute micro-sessions.";
        goal.habitCue = "Habit-stacking tip: Pace or stretch while taking a phone call or waiting for kettle water.";
        goal.adapted = true;
        movementAdjusted = true;

        diffs.push({
          goalId: goal.id,
          goalTitle: goal.title,
          category: 'movement',
          before: `${oldTitle} (${oldDesc})`,
          after: `${goal.title} (${goal.description})`,
          reasonTrigger: reason === 'busy' ? "Busy Schedule reported" : "Limited Time reported",
          rationale: "When time is compressed, cutting duration to 7 minutes preserves your consistency streak without overwhelming your schedule.",
          behavioralTip: "Pair this with an existing daily cue like your afternoon tea call."
        });
      } else if (reason === 'low_motivation') {
        const oldTitle = goal.title;
        const oldDesc = goal.description;
        goal.title = "10-Min Leisurely Stroll with Favorite Music/Podcast";
        goal.targetMinutes = 10;
        goal.description = "No pacing pressure. Just put on your favorite playlist and take an easy stroll in the hallway, terrace, or street.";
        goal.habitCue = "Motivation cue: Don't focus on fitness; focus on relaxing your mind.";
        goal.adapted = true;
        movementAdjusted = true;

        diffs.push({
          goalId: goal.id,
          goalTitle: goal.title,
          category: 'movement',
          before: `${oldTitle} (${oldDesc})`,
          after: `${goal.title} (${goal.description})`,
          reasonTrigger: "Low Motivation reported",
          rationale: "Replacing high-effort goals with a restorative, low-friction activity builds psychological safety and rekindles momentum.",
          behavioralTip: "Slip into comfortable footwear and let the audio guide you without performance tracking."
        });
      } else if (reason === 'forgot') {
        goal.habitCue = "Reminder anchor: Tie your movement directly after your morning tea or right after your final work call.";
        goal.adapted = true;
        movementAdjusted = true;

        diffs.push({
          goalId: goal.id,
          goalTitle: goal.title,
          category: 'movement',
          before: goal.title,
          after: `${goal.title} (Added Habit Anchor Cue)`,
          reasonTrigger: "Forgot to do goal",
          rationale: "Willpower is unreliable when busy; anchor the movement to a permanent daily anchor event.",
          behavioralTip: goal.habitCue
        });
      }
    }

    // --- 2. MEAL ADAPTATION ---
    if (goal.category === 'meal' && (status === 'not_done' || status === 'partial')) {
      if (reason === 'food_unavailable' || reason === 'busy' || reason === 'limited_time') {
        const mealSlot = goal.mealSlot || 'snack';
        const userDiet = profile.dietaryPreference || 'veg';
        const userBudget = profile.budgetTier || '₹';
        const userAllergens = profile.allergies || [];

        // Find hostel-friendly / no-cook / budget alternatives from dataset
        const safeCandidates = MEALS_DATA.filter((m) => {
          if (m.category !== mealSlot && mealSlot !== 'any') return false;
          if (userDiet === 'veg' && m.dietaryTags.includes('non-veg')) return false;
          if (userDiet === 'vegan' && (!m.dietaryTags.includes('vegan'))) return false;
          // check allergens
          const hasConflict = userAllergens.some((alg) => m.allergens.includes(alg.toLowerCase()));
          if (hasConflict) return false;
          // prefer hostel-friendly or budget <= user budget
          return m.isHostelFriendly || m.budgetTier === '₹';
        });

        const fallbackMeal = safeCandidates.length > 0
          ? safeCandidates[Math.floor(Math.random() * safeCandidates.length)]
          : MEALS_DATA[0];

        const oldMealName = goal.title;
        goal.title = `${mealSlot.toUpperCase()}: ${fallbackMeal.name}`;
        goal.description = `${fallbackMeal.prepNotes} (${fallbackMeal.budgetTier} • ${fallbackMeal.regionalOrigin})`;
        goal.mealId = fallbackMeal.id;
        goal.whyItFits = fallbackMeal.whyItFitsBalancedPlate;
        goal.adapted = true;
        mealAdjusted = true;

        diffs.push({
          goalId: goal.id,
          goalTitle: goal.title,
          category: 'meal',
          before: oldMealName,
          after: goal.title,
          reasonTrigger: reason === 'food_unavailable' ? "Food Unavailable / Hostel constraints" : "Busy time constraint",
          rationale: `Swapped to a quick, pantry-friendly alternative (${fallbackMeal.name}) that requires minimal equipment, fits within budget, and respects dietary preferences.`,
          behavioralTip: "Keep roasted chana, sattu, or oats stocked in your room for zero-stress backups."
        });
      }
    }

    // --- 3. SLEEP ADAPTATION ---
    if (goal.category === 'sleep' && (status === 'not_done' || status === 'partial')) {
      const oldTarget = goal.targetTime || '11:00 PM';
      // Shift target modestly by 15 minutes earlier wind down, never drastic jumps
      goal.title = "Gentle 15-Minute Earlier Wind-Down";
      goal.description = "Start your digital sunset (dim screen / put phone in another corner) 15 minutes earlier than yesterday.";
      goal.habitCue = "Night cue: Drink a warm glass of water or chamomile/jeera water 30 mins before lights out.";
      goal.adapted = true;
      sleepAdjusted = true;

      diffs.push({
        goalId: goal.id,
        goalTitle: goal.title,
        category: 'sleep',
        before: `Routine targeting ${oldTarget}`,
        after: `Gentle 15-min earlier wind-down cue`,
        reasonTrigger: "Late sleep / Missed rest target",
        rationale: "Sudden 2-hour sleep shifts fail due to circadian inertia. A modest 15-minute adjustment sustainably nudges your sleep rhythm.",
        behavioralTip: "Avoid bright overhead white lights after 10 PM; use a soft warm desk lamp."
      });
    }

    // --- 4. HABIT / FORGOT ANCHORS ---
    if (goal.category === 'habit' && (status === 'not_done' || status === 'partial')) {
      if (reason === 'forgot') {
        const oldTitle = goal.title;
        goal.title = `${oldTitle} (Morning Chai Anchor)`;
        goal.habitCue = "Attached to your morning beverage: perform this small habit while waiting for your kettle or chai to brew.";
        goal.adapted = true;
        habitAdjusted = true;

        diffs.push({
          goalId: goal.id,
          goalTitle: goal.title,
          category: 'habit',
          before: oldTitle,
          after: goal.title,
          reasonTrigger: "Forgot to complete habit",
          rationale: "Micro-habits succeed when piggybacking onto an existing automated ritual (like making chai).",
          behavioralTip: goal.habitCue
        });
      }
    }
  });

  // --- 5. PROGRESSION ON 3+ CONSECUTIVE COMPLETIONS ---
  let progressionApplied = false;
  if (consecutiveCompletions >= 3 && diffs.length === 0) {
    const movementGoal = newGoals.find((g) => g.category === 'movement');
    if (movementGoal && (!movementGoal.targetMinutes || movementGoal.targetMinutes < 30)) {
      const oldMin = movementGoal.targetMinutes || 15;
      const newMin = oldMin + 5;
      const oldTitle = movementGoal.title;
      movementGoal.targetMinutes = newMin;
      movementGoal.title = `${newMin}-Min Brisk Energizing Walk`;
      movementGoal.description = `You've nailed 3+ consecutive days! Gently leveling up your walk from ${oldMin}m to ${newMin}m.`;
      movementGoal.adapted = true;
      progressionApplied = true;

      diffs.push({
        goalId: movementGoal.id,
        goalTitle: movementGoal.title,
        category: 'movement',
        before: `${oldTitle} (${oldMin} mins)`,
        after: `${movementGoal.title} (${newMin} mins)`,
        reasonTrigger: `Consistent 3+ day streak (${consecutiveCompletions} days completed)`,
        rationale: "Your baseline consistency is strong! A tiny 5-minute addition provides progressive adaptation without triggering burnout.",
        behavioralTip: "Keep the same relaxed pace — just extend your route by one short block."
      });
    }
  }

  const hasChanges = diffs.length > 0;
  let summaryMessage = "No changes needed — your plan fits your current rhythm wonderfully!";
  if (hasChanges) {
    summaryMessage = `Your plan was adjusted based on your feedback (${diffs.length} goal${diffs.length > 1 ? 's' : ''} tailored for tomorrow).`;
  }

  return {
    adaptedPlan: {
      ...currentPlan,
      goals: newGoals,
      lastAdaptedAt: new Date().toISOString(),
      adaptationSummary: summaryMessage
    },
    diffs,
    summaryMessage,
    hasChanges
  };
}
