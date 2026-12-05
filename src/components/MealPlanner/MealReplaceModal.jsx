import React, { useState } from 'react';
import { Modal } from '../Common/Modal.jsx';
import { Utensils, ArrowRight, Check } from 'lucide-react';

export function MealReplaceModal({ 
  isOpen, 
  onClose, 
  selectedMeal, 
  currentGoals = [], 
  onConfirmReplace 
}) {
  if (!selectedMeal) return null;

  // Meal slot default matching the meal category, fallback to breakfast
  const [targetSlot, setTargetSlot] = useState(selectedMeal.category || 'breakfast');
  const [done, setDone] = useState(false);

  // Find existing meal goal in current plan
  const existingGoal = currentGoals.find(
    (g) => g.category === 'meal' && g.mealSlot === targetSlot
  );

  const handleConfirm = () => {
    setDone(true);
    onConfirmReplace(targetSlot, selectedMeal);
    setTimeout(() => {
      setDone(false);
      onClose();
    }, 400);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Replace Meal in Today's Plan"
      subtitle="Instantly updates your active schedule on the Dashboard and Plan tabs."
      maxWidth="max-w-md"
    >
      <div className="space-y-5">
        {/* Slot Selection */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-1.5">
            Select Meal Slot to Replace:
          </label>
          <div className="grid grid-cols-4 gap-2">
            {['breakfast', 'lunch', 'snack', 'dinner'].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTargetSlot(slot)}
                id={`slot-select-${slot}`}
                className={`py-2 px-1 rounded-xl text-xs font-bold capitalize transition-all border ${
                  targetSlot === slot
                    ? 'bg-forest-900 border-forest-900 text-white shadow-subtle'
                    : 'bg-white border-charcoal-200 text-charcoal-600 hover:bg-cream-100'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Before vs After Preview */}
        <div className="p-4 bg-cream-50 rounded-2xl border border-charcoal-200/80 space-y-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-charcoal-400 block mb-0.5">
              Current {targetSlot.toUpperCase()}:
            </span>
            <p className="text-xs font-medium text-charcoal-800">
              {existingGoal ? existingGoal.title : `No meal currently set for ${targetSlot}`}
            </p>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight className="w-4 h-4 text-forest-700" />
          </div>

          <div className="p-2.5 bg-forest-50 border border-forest-200 rounded-xl">
            <span className="text-[10px] uppercase font-extrabold text-forest-800 block mb-0.5">
              New Replacement:
            </span>
            <p className="text-xs font-bold text-forest-950">
              {selectedMeal.name}
            </p>
            <p className="text-[11px] text-charcoal-600 mt-0.5">
              {selectedMeal.prepNotes} ({selectedMeal.budgetTier} • {selectedMeal.regionalOrigin})
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-charcoal-600 hover:bg-charcoal-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            id="confirm-meal-replace-btn"
            disabled={done}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold rounded-xl shadow-soft transition-all active:scale-95"
          >
            {done ? (
              <>
                <Check className="w-4 h-4 text-mint-400" />
                <span>Updated!</span>
              </>
            ) : (
              <>
                <Utensils className="w-4 h-4 text-mint-400" />
                <span>Confirm Replacement</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
