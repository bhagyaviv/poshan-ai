import React from 'react';
import { Modal } from '../Common/Modal.jsx';
import { ArrowRight, Sparkles, CheckCircle2, Lightbulb } from 'lucide-react';

export function PlanDiffModal({ isOpen, onClose, diffData }) {
  if (!diffData) return null;

  const { diffs = [], summaryMessage, hasChanges, date } = diffData;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Why Your Plan Changed"
      subtitle={summaryMessage || "Deterministic adaptation applied to fit your real life schedule."}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        {!hasChanges || diffs.length === 0 ? (
          <div className="p-8 text-center bg-forest-50/50 border border-forest-100 rounded-3xl">
            <CheckCircle2 className="w-12 h-12 mx-auto text-forest-700 mb-3" />
            <h4 className="text-base font-bold text-forest-950">
              No Adjustments Needed!
            </h4>
            <p className="text-xs text-charcoal-600 mt-1 max-w-md mx-auto leading-relaxed">
              Your goals are fitting your schedule smoothly. Tomorrow's plan maintains your balanced rhythm without unnecessary disruptions.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {diffs.map((diff, index) => (
              <div 
                key={diff.goalId || index}
                className="bg-cream-50 border border-charcoal-200/80 rounded-2xl p-4 sm:p-5 shadow-subtle space-y-3"
              >
                {/* Trigger Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-forest-900 text-mint-300">
                      {diff.category}
                    </span>
                    <span className="text-xs font-semibold text-charcoal-500">
                      Triggered by: <span className="text-coral-600 font-bold">{diff.reasonTrigger}</span>
                    </span>
                  </div>
                </div>

                {/* Before vs After Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {/* Before */}
                  <div className="p-3 rounded-xl bg-white border border-charcoal-200">
                    <span className="text-[10px] uppercase font-extrabold text-charcoal-400 block mb-1">
                      Yesterday's Target (Before)
                    </span>
                    <p className="text-xs text-charcoal-700 font-medium">
                      {diff.before}
                    </p>
                  </div>

                  {/* After */}
                  <div className="p-3 rounded-xl bg-forest-50 border border-forest-300 relative">
                    <span className="text-[10px] uppercase font-extrabold text-forest-800 block mb-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-forest-700" />
                      Tomorrow's Adapted Target (After)
                    </span>
                    <p className="text-xs text-forest-950 font-bold">
                      {diff.after}
                    </p>
                  </div>
                </div>

                {/* Plain Language Rationale */}
                <div className="p-3 rounded-xl bg-white border border-charcoal-100 flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-charcoal-700 leading-relaxed">
                    <p className="font-semibold text-charcoal-900">Why this helps:</p>
                    <p className="mt-0.5">{diff.rationale}</p>
                    {diff.behavioralTip && (
                      <p className="mt-1 text-forest-800 font-medium">
                        💡 <em>Tip: {diff.behavioralTip}</em>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Note */}
        <div className="pt-2 border-t border-charcoal-100 flex items-center justify-between">
          <p className="text-[11px] text-charcoal-500 italic">
            * Rules are deterministic and grounded in behavioral psychology (habit stacking & friction reduction).
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold rounded-xl transition-all"
          >
            Got it, looks great
          </button>
        </div>
      </div>
    </Modal>
  );
}
