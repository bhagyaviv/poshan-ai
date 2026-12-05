import React from 'react';
import { Modal } from '../Common/Modal.jsx';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export function ResetConfirmModal({ isOpen, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Reset Demo Data?"
      subtitle="Returns the application to a fresh, clean onboarding state."
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="p-4 bg-coral-50 border border-coral-200 rounded-2xl flex items-start gap-3 text-xs text-coral-900">
          <AlertTriangle className="w-5 h-5 text-coral-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Are you sure you want to reset?</p>
            <p className="text-coral-800 leading-relaxed">
              This will clear your active check-ins, adapted plan, and seeded history logs. You can always re-load the demo profile anytime from the top bar or profile tab.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-charcoal-600 hover:bg-charcoal-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            id="confirm-reset-demo-btn"
            className="flex items-center gap-1.5 px-4 py-2 bg-coral-600 hover:bg-coral-700 text-white text-xs font-bold rounded-xl shadow-soft transition-all active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Yes, Reset Everything</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
