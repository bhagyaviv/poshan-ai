/**
 * Rule-based matching engine for AI Wellness Coach in Demo Mode.
 * Transparent, deterministic, and safe.
 */

import { COACH_INTENTS, SUGGESTION_PROMPTS } from '../data/coachKnowledge.js';

export function processCoachQuery(userInput, profile = {}, recentCheckInTrend = {}) {
  const normalized = (userInput || '').toLowerCase().trim();

  if (!normalized) {
    return {
      intentId: 'EMPTY',
      response: "Please ask a question about Indian meals, hostel routines, daily movement, sleep, or how our plan adapts to your real life! 😊",
      suggestions: SUGGESTION_PROMPTS
    };
  }

  // 1. Check Safety Trigger first
  const safetyIntent = COACH_INTENTS.find((it) => it.isSafetyTrigger);
  if (safetyIntent && safetyIntent.keywords.some((kw) => normalized.includes(kw))) {
    return {
      intentId: safetyIntent.id,
      response: safetyIntent.responseGenerator(normalized, profile),
      isSafetyAlert: true,
      suggestions: ["What are healthy everyday habits instead?", "Affordable vegetarian meals?", "How does adaptation work?"]
    };
  }

  // 2. Score other intents
  let bestIntent = null;
  let maxScore = 0;

  COACH_INTENTS.forEach((intent) => {
    if (intent.isSafetyTrigger) return;
    let score = 0;
    intent.keywords.forEach((kw) => {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
      }
    });

    if (score > maxScore) {
      maxScore = score;
      bestIntent = intent;
    }
  });

  if (bestIntent && maxScore > 0) {
    return {
      intentId: bestIntent.id,
      response: bestIntent.responseGenerator(normalized, profile),
      suggestions: SUGGESTION_PROMPTS.slice(0, 3)
    };
  }

  // Graceful fallback with contextual suggestions
  const fallbackResponse = 
    `Thank you for asking! In **AI Coach Demo Mode**, I provide rule-based guidance for daily Indian meals, budget-friendly nutrition, hostel life, realistic movement, and adaptive habits.\n\n` +
    `Try asking about:\n` +
    `• **Hostel/Student nutrition**: "What can I make in a kettle with no stove?"\n` +
    `• **Budget foods**: "Affordable Indian protein sources under ₹40?"\n` +
    `• **Adaptive logic**: "What happens if I miss my walk because I was busy?"\n` +
    `• **Movement & habits**: "Quick movement snack during coding/study?"`;

  return {
    intentId: 'FALLBACK',
    response: fallbackResponse,
    suggestions: SUGGESTION_PROMPTS
  };
}
