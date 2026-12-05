import React, { useState } from 'react';
import { 
  Clock, 
  MapPin, 
  Sparkles, 
  Utensils, 
  Check, 
  Heart, 
  ShieldAlert, 
  ChevronDown, 
  ChevronUp,
  Flame
} from 'lucide-react';
import { Badge } from '../Common/Badge.jsx';

export function MealCard({ 
  meal, 
  onReplaceMeal, 
  onToggleFavorite, 
  isFavorite = false,
  isUserAllergic = false 
}) {
  const [expanded, setExpanded] = useState(false);
  const [replacing, setReplacing] = useState(false);

  const handleReplaceClick = () => {
    setReplacing(true);
    onReplaceMeal(meal);
    setTimeout(() => setReplacing(false), 600);
  };

  return (
    <div className={`bg-white rounded-3xl p-5 border transition-all duration-200 shadow-soft flex flex-col justify-between ${
      isUserAllergic 
        ? 'border-coral-300 bg-coral-50/20 opacity-80' 
        : 'border-charcoal-100 hover:border-forest-300 hover:shadow-elevated'
    }`}>
      {/* Top Details & Tags */}
      <div className="space-y-3">
        {/* Header line: Region & Budget */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-charcoal-500">
            <MapPin className="w-3.5 h-3.5 text-forest-700" />
            {meal.regionalOrigin}
          </span>
          <div className="flex items-center gap-1.5">
            <Badge variant="budget" size="sm">
              {meal.budgetTier} {meal.budgetTier === '₹' ? 'Budget' : meal.budgetTier === '₹₹' ? 'Moderate' : 'Special'}
            </Badge>
            <button
              onClick={() => onToggleFavorite && onToggleFavorite(meal.id)}
              aria-label={isFavorite ? "Remove favorite" : "Save to favorites"}
              className={`p-1.5 rounded-full transition-colors ${
                isFavorite ? 'text-coral-500 bg-coral-50' : 'text-charcoal-400 hover:text-coral-500 hover:bg-charcoal-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Meal Name & Category */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-forest-50 text-forest-800 border border-forest-100">
              {meal.category}
            </span>
            {meal.isHostelFriendly && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-mint-100 text-forest-900 border border-mint-200">
                ⚡ Hostel Friendly
              </span>
            )}
          </div>
          <h3 className="text-base font-bold text-charcoal-900 leading-snug">
            {meal.name}
          </h3>
        </div>

        {/* Dietary Tag Chips */}
        <div className="flex flex-wrap gap-1">
          {meal.dietaryTags.map((tag) => (
            <span 
              key={tag}
              className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                tag === 'veg' ? 'bg-forest-50 text-forest-800 border border-forest-200' :
                tag === 'non-veg' ? 'bg-coral-50 text-coral-700 border border-coral-200' :
                tag === 'eggetarian' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
                'bg-charcoal-100 text-charcoal-600'
              }`}
            >
              {tag}
            </span>
          ))}
          {meal.prepTimeMinutes && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-charcoal-500 px-2 py-0.5 rounded-full bg-cream-200">
              <Clock className="w-3 h-3" />
              {meal.prepTimeMinutes}m
            </span>
          )}
        </div>

        {/* Allergy Warning if triggered */}
        {isUserAllergic && (
          <div className="flex items-center gap-1.5 p-2 bg-coral-50 border border-coral-200 rounded-xl text-[11px] text-coral-800 font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 text-coral-600 flex-shrink-0" />
            <span>Contains your flagged allergen: {meal.allergens.join(', ')}</span>
          </div>
        )}

        {/* Qualitative Balanced Plate Note (No fabricated numbers) */}
        <div className="bg-cream-100/70 p-3 rounded-2xl border border-cream-300/50">
          <div className="flex items-center gap-1.5 text-xs font-bold text-forest-900 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-forest-700" />
            <span>Why it fits a balanced plate</span>
          </div>
          <p className="text-xs text-charcoal-700 leading-relaxed">
            {meal.whyItFitsBalancedPlate}
          </p>
        </div>

        {/* Expandable Prep Details */}
        {expanded && (
          <div className="p-3 bg-white rounded-2xl border border-charcoal-200 text-xs text-charcoal-700 space-y-2 animate-fade-slide-up">
            <div>
              <span className="font-bold text-charcoal-900 block mb-1">Ingredients:</span>
              <p className="text-charcoal-600 leading-normal">{meal.ingredients.join(', ')}</p>
            </div>
            <div>
              <span className="font-bold text-charcoal-900 block mb-1">Preparation Note:</span>
              <p className="text-charcoal-600 leading-normal">{meal.prepNotes}</p>
            </div>
          </div>
        )}
      </div>

      {/* Card Actions Footer */}
      <div className="pt-4 mt-3 border-t border-charcoal-100 flex items-center justify-between gap-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-semibold text-charcoal-500 hover:text-charcoal-800 flex items-center gap-1"
        >
          <span>{expanded ? 'Less info' : 'Ingredients'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={handleReplaceClick}
          id={`replace-meal-${meal.id}`}
          disabled={isUserAllergic || replacing}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-subtle ${
            isUserAllergic
              ? 'bg-charcoal-100 text-charcoal-400 cursor-not-allowed'
              : replacing
              ? 'bg-mint-400 text-forest-950 scale-95'
              : 'bg-forest-900 hover:bg-forest-800 text-white active:scale-95'
          }`}
        >
          {replacing ? (
            <>
              <Check className="w-3.5 h-3.5 text-forest-950" />
              <span>Replaced!</span>
            </>
          ) : (
            <>
              <Utensils className="w-3.5 h-3.5 text-mint-400" />
              <span>Replace in Plan</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
