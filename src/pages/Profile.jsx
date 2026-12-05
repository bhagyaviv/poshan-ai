import React, { useState } from 'react';
import { 
  UserCircle2, 
  Sparkles, 
  ShieldCheck, 
  Check, 
  RotateCcw, 
  AlertTriangle,
  HardDrive,
  Heart
} from 'lucide-react';
import { Badge } from '../components/Common/Badge.jsx';

export function Profile({
  profile,
  onSaveProfile,
  onLoadDemoData,
  onOpenResetConfirm
}) {
  const [formData, setFormData] = useState({
    displayName: profile.displayName || "Aarav Sharma",
    ageRange: profile.ageRange || "18-24",
    dietaryPreference: profile.dietaryPreference || "veg",
    allergies: profile.allergies || [],
    foodBudgetTier: profile.foodBudgetTier || "₹",
    scheduleType: profile.scheduleType || "student_hostel",
    activityLevel: profile.activityLevel || "moderate",
    sleepTarget: profile.sleepTarget || "11:15 PM"
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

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
    { id: "student_hostel", label: "Student / Hostel (Kettle/Mess/No Stove)" },
    { id: "working_office", label: "Working Professional (Commute/Office)" },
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

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      ...formData
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const isUnder18 = formData.ageRange === "Under 18";

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-fade-slide-up max-w-4xl">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
              User Preferences
            </span>
            {profile.isDemoProfile && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cream-200 text-charcoal-700">
                Demo Profile Active
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-forest-950">
            Profile & Living Preferences
          </h2>
          <p className="text-xs text-charcoal-600 mt-1 leading-relaxed">
            Personalize your living reality: schedule constraints, food budget, and dietary choices.
          </p>
        </div>

        {/* Demo Fast-Load Button */}
        <button
          onClick={onLoadDemoData}
          id="profile-load-demo-btn"
          className="flex items-center gap-1.5 px-4 py-2 bg-cream-200 hover:bg-cream-300 text-charcoal-800 text-xs font-bold rounded-xl transition-all self-start sm:self-auto border border-charcoal-200"
        >
          <Sparkles className="w-3.5 h-3.5 text-forest-700" />
          <span>Reload 10-Day Demo Profile</span>
        </button>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleFormSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-charcoal-100 shadow-soft space-y-6">
        {savedSuccess && (
          <div className="p-4 bg-mint-50 border border-mint-300 rounded-2xl flex items-center gap-2 text-xs font-bold text-forest-900 animate-check-pop">
            <Check className="w-4 h-4 text-forest-800" />
            <span>Preferences saved successfully! Adaptive rules now reflect your updated setup.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Display Name */}
          <div>
            <label className="block text-xs font-bold text-charcoal-700 mb-1">
              Display Name
            </label>
            <input
              type="text"
              value={formData.displayName}
              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
              className="w-full text-xs font-semibold px-3.5 py-2.5 bg-cream-50 rounded-xl border border-charcoal-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800"
              required
            />
          </div>

          {/* Age Range */}
          <div>
            <label className="block text-xs font-bold text-charcoal-700 mb-1">
              Age Range
            </label>
            <select
              value={formData.ageRange}
              onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
              className="w-full text-xs font-semibold px-3.5 py-2.5 bg-cream-50 rounded-xl border border-charcoal-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800"
            >
              {ageRanges.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Dietary Preference */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-2">
            Dietary Preference
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {diets.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setFormData({ ...formData, dietaryPreference: d.id })}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                  formData.dietaryPreference === d.id
                    ? 'bg-forest-900 text-white border-forest-900 shadow-subtle'
                    : 'bg-white text-charcoal-700 border-charcoal-200 hover:bg-cream-50'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Living Schedule */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-2">
            Living Schedule & Kitchen Access
          </label>
          <div className="space-y-2">
            {schedules.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFormData({ ...formData, scheduleType: s.id })}
                className={`w-full text-left p-3.5 rounded-xl text-xs font-semibold transition-all border flex items-center justify-between ${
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

        {/* Daily Food Budget */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-2">
            Daily Food Budget Tier
          </label>
          <div className="space-y-2">
            {budgetTiers.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setFormData({ ...formData, foodBudgetTier: b.id })}
                className={`w-full text-left p-3 rounded-xl text-xs font-semibold transition-all border flex items-center justify-between ${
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

        {/* Allergens & Restrictions */}
        <div>
          <label className="block text-xs font-bold text-charcoal-700 mb-1">
            Allergies & Restrictions
          </label>
          <p className="text-[11px] text-charcoal-500 mb-2">
            Excluded foods will be safely blocked from automatic meal adaptations.
          </p>
          <div className="flex flex-wrap gap-2">
            {commonAllergens.map((alg) => {
              const active = formData.allergies.includes(alg.toLowerCase());
              return (
                <button
                  key={alg}
                  type="button"
                  onClick={() => toggleAllergen(alg)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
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

        {/* Safety & Youth Protection Principle */}
        <div className="p-4 bg-forest-50/70 border border-forest-100 rounded-2xl flex items-start gap-3 text-xs text-charcoal-700">
          <ShieldCheck className="w-5 h-5 text-forest-700 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-forest-950">Ethical & Honest Design Commitment</span>
            <p className="text-charcoal-600 leading-relaxed">
              PoshanPath AI never records weight, BMI, or clinical diagnostics. 
              {isUnder18 ? " For young adults under 18, all weight language is strictly excluded in favor of energy and movement joy." : " We focus entirely on consistent routines and real Indian nourishment."}
            </p>
          </div>
        </div>

        {/* Submit & Reset Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-charcoal-100">
          <button
            type="button"
            onClick={onOpenResetConfirm}
            id="profile-reset-btn"
            className="flex items-center gap-1.5 text-xs font-bold text-coral-600 hover:text-coral-800 transition-colors self-start sm:self-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo & Clear Local Data</span>
          </button>

          <button
            type="submit"
            id="profile-save-btn"
            className="flex items-center justify-center gap-2 px-6 py-2.5 bg-forest-900 hover:bg-forest-800 text-white text-xs font-bold rounded-xl shadow-soft transition-all active:scale-95"
          >
            <Check className="w-4 h-4 text-mint-400" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>

      {/* Clinical Disclaimer in Profile Footer */}
      <div className="p-4 bg-cream-100/70 rounded-2xl border border-cream-300/60 text-center text-xs text-charcoal-500">
        * PoshanPath AI is an educational lifestyle coach in Demo Mode. It does not provide medical diagnoses, treatment plans, or clinical validation.
      </div>
    </div>
  );
}
