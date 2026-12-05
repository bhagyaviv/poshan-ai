import React, { useState } from 'react';
import { Compass, CheckCircle2, ArrowRight, ArrowLeft, X, Sparkles, Eye } from 'lucide-react';

const TOUR_STEPS = [
  {
    step: 1,
    title: "1. 30-Second Hackathon Pitch & Overview",
    desc: "Welcome! PoshanPath AI is an adaptive wellness coach that listens to why you missed goals and rebuilds tomorrow's plan using authentic Indian foods and budgets.",
    actionPrompt: "Notice the Dashboard consistency score, today's schedule, and the 'Simulate Busy Day' shortcut.",
    targetTab: "dashboard"
  },
  {
    step: 2,
    title: "2. Explore Indian Meal Planner (42 Meals)",
    desc: "Browse regional foods from North, South, East, and West with qualitative balanced plate rationale (zero fake calories) and budget tiers (₹ / ₹₹ / ₹₹₹).",
    actionPrompt: "Click 'Replace in Plan' on any meal (like Sprouts Chaat or Soya Pulao) to instantly update your daily schedule.",
    targetTab: "mealPlanner"
  },
  {
    step: 3,
    title: "3. Test AI Coach Demo Mode & Safety Guardrails",
    desc: "Our coach is a transparent, rule-based engine. Try asking about hostel food ('Hostel snacks under ₹30') or medical topics ('Can you treat diabetes?') to see safe boundaries.",
    actionPrompt: "Send a message or click one of the quick suggestion chips.",
    targetTab: "coach"
  },
  {
    step: 4,
    title: "4. Trigger the Core Adaptive Loop",
    desc: "Click 'Simulate Busy Day' on Dashboard or Daily Plan. It marks today's movement as missed with reason 'Busy schedule' and opens the check-in modal.",
    actionPrompt: "Submit the check-in to witness deterministic replanning in real time.",
    targetTab: "dailyPlan"
  },
  {
    step: 5,
    title: "5. Inspect 'Why Your Plan Changed' Diff",
    desc: "Notice how tomorrow's walk adapts from 20 minutes to a 7-minute 'Movement Snack' with a plain-language explanation and habit-stacking cue.",
    actionPrompt: "Click 'Why Plan Changed' or 'View Diff' to see the side-by-side comparison.",
    targetTab: "dashboard"
  },
  {
    step: 6,
    title: "6. Honest Progress & Real Data Insights",
    desc: "Streaks and Recharts graphs are calculated strictly from real logs (labeled 'Sample data' for demo records). No exaggerated claims.",
    actionPrompt: "Explore the weekly bar chart and data-backed behavioural observations.",
    targetTab: "insights"
  }
];

export function GuidedTour({ isOpen, onClose, onNavigateTab }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isOpen) return null;

  const current = TOUR_STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < TOUR_STEPS.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      if (onNavigateTab && TOUR_STEPS[nextIndex].targetTab) {
        onNavigateTab(TOUR_STEPS[nextIndex].targetTab);
      }
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      const prevIndex = currentStepIndex - 1;
      setCurrentStepIndex(prevIndex);
      if (onNavigateTab && TOUR_STEPS[prevIndex].targetTab) {
        onNavigateTab(TOUR_STEPS[prevIndex].targetTab);
      }
    }
  };

  const handleJumpToTab = () => {
    if (onNavigateTab && current.targetTab) {
      onNavigateTab(current.targetTab);
    }
  };

  return (
    <aside 
      aria-label="Demo Tour Guide"
      className="fixed bottom-20 md:bottom-6 right-4 sm:right-8 z-50 w-[92vw] sm:w-96 bg-white rounded-3xl border border-forest-200 shadow-elevated p-5 animate-fade-slide-up"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-charcoal-100">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-xl bg-forest-900 text-mint-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-forest-900 uppercase tracking-wider">
              Judge Demo Guide
            </h4>
            <span className="text-[10px] text-charcoal-500 font-semibold">
              Step {current.step} of {TOUR_STEPS.length}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close Tour"
          className="p-1.5 text-charcoal-400 hover:text-charcoal-700 hover:bg-charcoal-100 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="py-3.5 space-y-2.5">
        <h3 className="text-sm font-bold text-charcoal-900 leading-snug">
          {current.title}
        </h3>
        <p className="text-xs text-charcoal-600 leading-relaxed">
          {current.desc}
        </p>

        <div className="p-3 bg-mint-50/70 border border-mint-200 rounded-2xl flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-forest-700 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-forest-950 font-medium leading-relaxed">
            <strong>Action:</strong> {current.actionPrompt}
          </p>
        </div>
      </div>

      {/* Progress Dots & Navigation */}
      <div className="pt-2 border-t border-charcoal-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {TOUR_STEPS.map((s, idx) => (
            <div
              key={s.step}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentStepIndex
                  ? 'w-6 bg-forest-900'
                  : 'w-1.5 bg-charcoal-200'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {currentStepIndex > 0 && (
            <button
              onClick={handlePrev}
              aria-label="Previous tour step"
              className="p-2 text-charcoal-600 hover:bg-charcoal-100 rounded-xl transition-colors text-xs font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={handleNext}
            id="tour-next-step-btn"
            className="flex items-center gap-1.5 px-4 py-2 bg-forest-900 hover:bg-forest-800 text-white rounded-xl text-xs font-bold transition-all shadow-subtle active:scale-95"
          >
            <span>{currentStepIndex === TOUR_STEPS.length - 1 ? 'Finish Tour' : 'Next Step'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-mint-400" />
          </button>
        </div>
      </div>
    </aside>
  );
}
