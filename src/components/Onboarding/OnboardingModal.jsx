import React, { useState } from 'react';
import { Modal } from '../Common/Modal.jsx';
import { UserCheck, Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react';

export function OnboardingModal({ isOpen, onClose, currentProfile = {}, onSaveProfile, onLoadDemoProfile }) {
  const [formData, setFormData] = useState({
    displayName: currentProfile.displayName || "Aarav Sharma",
    ageRange: currentProfile.ageRange || "18-24",
    dietaryPreference: currentProfile.dietaryPreference || "veg",
    allergies: currentProfile.allergies || [],
    foodBudgetTier: currentProfile.foodBudgetTier || "₹",
    scheduleType: currentProfile.scheduleType || "student_hostel",
    activityLevel: currentProfile.activityLevel || "moderate",
    sleepTarget: currentProfile.sleepTarget || "11:15 PM"
  });

  const ageRanges = ["Under 18", "18-24", "25-34", "35-49", "50+"];
  const diets = [
    { id: "veg", label: "Vegetarian" },
    { id: "eggetarian", label: "Eggetarian" },
    { id: "non-veg", label: "Non-Vegetarian" },
    { id: "vegan", label: "Vegan" }
  ];
  const budgetTiers = [
    { id: "₹", label: "₹ Budget (Under ₹40 / meal)" },
    { id: "₹₹", label: "₹₹ Moderate (₹40–₹90 / meal)" },
    { id: "₹₹₹", label: "₹₹₹ Flexible (₹90+ / meal)" }
  ];
  const schedules = [
    { id: "student_hostel", label: "Student / Hostel (No stove, kettle/mess)" },
    { id: "working_office", label: "Working Professional (Office / Commute)" },
    { id: "flexible_wfh", label: "Work From Home / Flexible" }
  ];
  const commonAllergens = ["Peanuts", "Dairy", "Gluten", "Soy", "Eggs", "Tree Nuts"];

  const toggleAllergen = (alg) => {
    setFormData((prev) => {
      const exists = prev.allergies.includes(alg.toLowerCase());
      if (exists) {
        return { ...prev, allergies: prev.allergies.filter((a) => a !== alg.toLowerCase()) };
      } else {
        return { ...prev, allergies: [...prev.allergies, alg.toLowerCase()] };
      }
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile({
      ...formData,
      onboardingCompleted: true,
      isDemoProfile: false
    });
    onClose();
  };

  const isUnder18 = formData.ageRange === "Under 18";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Personalize Your Wellness Routine"
      subtitle="Takes 60 seconds. We tailor your Indian meal suggestions and daily habit pacing."
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSave} className="space-y-6">
        {/* Quick Demo Shortcut Banner */}
        <div className="p-4 bg-forest-50 border border-forest-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-forest-900 block">
              In a hurry or evaluating for hackathon judging?
            </span>
            <span className="text-xs text-charcoal-600 block mt-0.5">
              Load our pre-configured demo student profile with ~10 days of realistic history instantly.
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onLoadDemoProfile();
              onClose();
            }}
            id="onboarding-load-demo-btn"
            className="px-4 py-2 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold rounded-xl shadow-subtle whitespace-nowrap self-start sm:self-center transition-all active:scale-95"
          >
            Start with Demo Profile
          </button>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Display Name */}
          <div>
            <label className="block text-xs font-bold text-charcoal-700 mb-1">
              Your Name / Nickname
            </label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              className="w-full text-xs font-semibold px-3 py-2 bg-cream-50 rounded-xl border border-charcoal-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800"
              required
            />
          </div>

          {/* Age Range */}
          <div>
            <label className="block text-xs font-bold text-charcoal-700 mb-1">
              Age Group
            </label>
            <select
              value={formData.ageRange}
              onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
              className="w-full text-xs font-semibold px-3 py-2 bg-cream-50 rounded-xl border border-charcoal-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800"
            >
              {ageRanges.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Dietary Preference */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-1.5">
            Dietary Preference
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {diets.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setFormData({ ...formData, dietaryPreference: d.id })}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border ${
                  formData.dietaryPreference === d.id
                    ? 'bg-forest-900 text-white border-forest-900 shadow-subtle'
                    : 'bg-white text-charcoal-700 border-charcoal-200 hover:bg-cream-100'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule & Kitchen Reality */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-1.5">
            Daily Schedule & Living Situation
          </label>
          <div className="space-y-1.5">
            {schedules.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFormData({ ...formData, scheduleType: s.id })}
                className={`w-full text-left p-3 rounded-xl text-xs font-semibold transition-all border flex items-center justify-between ${
                  formData.scheduleType === s.id
                    ? 'bg-forest-50 border-forest-300 text-forest-950 font-bold'
                    : 'bg-white border-charcoal-200 text-charcoal-700 hover:bg-cream-50'
                }`}
              >
                <span>{s.label}</span>
                {formData.scheduleType === s.id && <Check className="w-4 h-4 text-forest-800" />}
              </button>
            ))}
          </div>
        </div>

        {/* Daily Food Budget Tier */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-1.5">
            Food Budget Tier
          </label>
          <div className="space-y-1.5">
            {budgetTiers.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setFormData({ ...formData, foodBudgetTier: b.id })}
                className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold transition-all border flex items-center justify-between ${
                  formData.foodBudgetTier === b.id
                    ? 'bg-amber-50 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-charcoal-200 text-charcoal-700 hover:bg-cream-50'
                }`}
              >
                <span>{b.label}</span>
                {formData.foodBudgetTier === b.id && <Check className="w-4 h-4 text-amber-800" />}
              </button>
            ))}
          </div>
        </div>

        {/* Allergies & Restrictions */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-1">
            Allergies & Dietary Restrictions (Optional)
          </label>
          <p className="text-[11px] text-charcoal-500 mb-2">
            Meals containing your selected allergens will be flagged or automatically filtered.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {commonAllergens.map((alg) => {
              const active = formData.allergies.includes(alg.toLowerCase());
              return (
                <button
                  key={alg}
                  type="button"
                  onClick={() => toggleAllergen(alg)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
                    active
                      ? 'bg-coral-500 text-white border-coral-600 shadow-sm'
                      : 'bg-white text-charcoal-700 border-charcoal-200 hover:bg-cream-100'
                  }`}
                >
                  {alg} {active ? '✓' : '+'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Safety & Youth Note */}
        <div className="p-3 bg-cream-100/70 rounded-2xl border border-cream-300/60 flex items-start gap-2.5 text-xs text-charcoal-600">
          <ShieldCheck className="w-4 h-4 text-forest-700 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Honest Design:</strong> We never collect weight, height, or medical diagnostics. 
            {isUnder18 ? " For young adults, we focus purely on healthy daily habits, hydration, and positive energy." : " Our focus is sustainable daily habits."}
          </p>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-charcoal-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-charcoal-600 hover:bg-charcoal-100 rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            id="save-profile-btn"
            className="flex items-center gap-1.5 px-6 py-2.5 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold rounded-xl shadow-soft transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-mint-400" />
            <span>Save & Apply Routine</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
