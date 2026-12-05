import React, { useState, useEffect } from 'react';
import { Modal } from '../Common/Modal.jsx';
import { Check, Clock, X, AlertCircle, Sparkles, MessageSquare } from 'lucide-react';

const MISS_REASONS = [
  { id: 'busy', label: 'Busy schedule / Work-study crunch' },
  { id: 'limited_time', label: 'Limited time / Short window' },
  { id: 'food_unavailable', label: 'Food unavailable / Mess closed' },
  { id: 'low_motivation', label: 'Low motivation / Fatigued' },
  { id: 'forgot', label: 'Forgot / Slipped my mind' },
  { id: 'other', label: 'Other (specify in note)' }
];

export function EveningCheckInModal({
  isOpen,
  onClose,
  goals = [],
  initialResponses = {},
  isAlreadySubmitted = false,
  onSubmitCheckIn
}) {
  const [responses, setResponses] = useState({});
  const [generalNote, setGeneralNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Initialize responses from goals and initialResponses
    const init = {};
    goals.forEach((g) => {
      init[g.id] = initialResponses[g.id] || { status: 'done', reason: '', note: '' };
    });
    setResponses(init);
  }, [goals, initialResponses, isOpen]);

  const handleStatusChange = (goalId, status) => {
    setResponses((prev) => ({
      ...prev,
      [goalId]: {
        ...(prev[goalId] || {}),
        status,
        // Reset reason if done
        reason: status === 'done' ? '' : (prev[goalId]?.reason || 'busy')
      }
    }));
  };

  const handleReasonChange = (goalId, reason) => {
    setResponses((prev) => ({
      ...prev,
      [goalId]: {
        ...(prev[goalId] || {}),
        reason
      }
    }));
  };

  const handleGoalNoteChange = (goalId, note) => {
    setResponses((prev) => ({
      ...prev,
      [goalId]: {
        ...(prev[goalId] || {}),
        note
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      onSubmitCheckIn(responses, generalNote);
      setSubmitting(false);
      onClose();
    }, 250);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Evening Check-in & Adaptive Replan"
      subtitle="Honest reflection rebuilds a smarter tomorrow. No judgment, only supportive adjustments."
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {isAlreadySubmitted && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-800">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-600" />
            <span>
              <strong>Note:</strong> You previously submitted today's check-in. Updating it will recalculate tomorrow's adapted plan.
            </span>
          </div>
        )}

        {/* Goals Checklist */}
        <div className="space-y-4">
          {goals.map((goal, index) => {
            const resp = responses[goal.id] || { status: 'done', reason: '', note: '' };
            const isDone = resp.status === 'done';
            const isPartial = resp.status === 'partial';
            const isNotDone = resp.status === 'not_done';

            return (
              <div 
                key={goal.id} 
                className={`p-4 rounded-2xl border transition-all ${
                  isDone 
                    ? 'bg-forest-50/50 border-forest-200' 
                    : isPartial 
                    ? 'bg-amber-50/50 border-amber-200' 
                    : 'bg-coral-50/50 border-coral-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-forest-700 bg-white px-2 py-0.5 rounded-full border border-forest-100">
                      {goal.category}
                    </span>
                    <h4 className="font-bold text-charcoal-900 text-sm mt-1">
                      {goal.title}
                    </h4>
                    <p className="text-xs text-charcoal-600 mt-0.5 line-clamp-1">
                      {goal.description}
                    </p>
                  </div>

                  {/* Done / Partial / Not Done Toggle Buttons */}
                  <div className="flex items-center gap-1.5 self-start sm:self-center bg-white p-1 rounded-xl border border-charcoal-200 shadow-subtle">
                    <button
                      type="button"
                      id={`checkin-done-${goal.id}`}
                      onClick={() => handleStatusChange(goal.id, 'done')}
                      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        isDone 
                          ? 'bg-mint-400 text-forest-950 shadow-sm' 
                          : 'text-charcoal-600 hover:bg-charcoal-100'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Done</span>
                    </button>

                    <button
                      type="button"
                      id={`checkin-partial-${goal.id}`}
                      onClick={() => handleStatusChange(goal.id, 'partial')}
                      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        isPartial 
                          ? 'bg-amber-300 text-amber-950 shadow-sm' 
                          : 'text-charcoal-600 hover:bg-charcoal-100'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Partial</span>
                    </button>

                    <button
                      type="button"
                      id={`checkin-notdone-${goal.id}`}
                      onClick={() => handleStatusChange(goal.id, 'not_done')}
                      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        isNotDone 
                          ? 'bg-coral-400 text-white shadow-sm' 
                          : 'text-charcoal-600 hover:bg-charcoal-100'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Not Done</span>
                    </button>
                  </div>
                </div>

                {/* Reason Selection (Appears only when Partial or Not Done) */}
                {(isPartial || isNotDone) && (
                  <div className="mt-3 pt-3 border-t border-charcoal-200/60 animate-fade-slide-up space-y-2">
                    <label 
                      htmlFor={`reason-select-${goal.id}`}
                      className="block text-xs font-semibold text-charcoal-700"
                    >
                      Why did this happen? (Guides our deterministic adaptation)
                    </label>
                    <select
                      id={`reason-select-${goal.id}`}
                      value={resp.reason || 'busy'}
                      onChange={(e) => handleReasonChange(goal.id, e.target.value)}
                      className="w-full text-xs font-medium px-3 py-2 bg-white rounded-xl border border-charcoal-300 focus:outline-none focus:ring-2 focus:ring-forest-800"
                    >
                      {MISS_REASONS.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.label}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      placeholder="Optional details (e.g. 'Stuck in lab till 8 PM')"
                      value={resp.note || ''}
                      onChange={(e) => handleGoalNoteChange(goal.id, e.target.value)}
                      className="w-full text-xs px-3 py-1.5 bg-white rounded-xl border border-charcoal-200 focus:outline-none focus:ring-1 focus:ring-forest-700 text-charcoal-700 placeholder:text-charcoal-400"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* General Evening Note */}
        <div className="space-y-1.5">
          <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal-800">
            <MessageSquare className="w-3.5 h-3.5 text-forest-800" />
            <span>Overall Daily Reflection (Optional)</span>
          </label>
          <textarea
            rows={2}
            value={generalNote}
            onChange={(e) => setGeneralNote(e.target.value)}
            placeholder="How did today feel? Any energy highs or fatigue?"
            className="w-full text-xs p-3 rounded-2xl border border-charcoal-200 bg-cream-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 transition-colors"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-charcoal-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-charcoal-600 hover:bg-charcoal-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            id="submit-evening-checkin-btn"
            disabled={submitting}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold shadow-soft transition-all active:scale-95 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 text-mint-400" />
            <span>{submitting ? 'Adapting Plan...' : 'Submit & Rebuild Tomorrow'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
