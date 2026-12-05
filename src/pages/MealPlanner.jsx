import React, { useState, useMemo } from 'react';
import { MEALS_DATA } from '../data/mealsData.js';
import { MealCard } from '../components/MealPlanner/MealCard.jsx';
import { MealFilterBar } from '../components/MealPlanner/MealFilterBar.jsx';
import { MealReplaceModal } from '../components/MealPlanner/MealReplaceModal.jsx';
import { ShieldCheck, UtensilsCrossed, Sparkles } from 'lucide-react';

export function MealPlanner({ profile, currentGoals = [], onReplaceMealInPlan }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDiet, setSelectedDiet] = useState('all');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [hostelOnly, setHostelOnly] = useState(false);
  const [favorites, setFavorites] = useState([]);
  
  // Modal state
  const [selectedMealForReplace, setSelectedMealForReplace] = useState(null);
  const [isReplaceModalOpen, setIsReplaceModalOpen] = useState(false);

  const userAllergens = profile.allergies || [];

  // Filter logic
  const filteredMeals = useMemo(() => {
    return MEALS_DATA.filter((meal) => {
      // 1. Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = meal.name.toLowerCase().includes(query);
        const matchesIngredients = meal.ingredients.some((ing) => ing.toLowerCase().includes(query));
        const matchesRegion = meal.regionalOrigin.toLowerCase().includes(query);
        if (!matchesName && !matchesIngredients && !matchesRegion) return false;
      }

      // 2. Category Filter
      if (selectedCategory !== 'all' && meal.category !== selectedCategory) {
        return false;
      }

      // 3. Diet Filter
      if (selectedDiet !== 'all') {
        if (!meal.dietaryTags.includes(selectedDiet)) {
          return false;
        }
      }

      // 4. Budget Filter
      if (selectedBudget !== 'all' && meal.budgetTier !== selectedBudget) {
        return false;
      }

      // 5. Hostel Only
      if (hostelOnly && !meal.isHostelFriendly) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedDiet, selectedBudget, hostelOnly]);

  const handleOpenReplace = (meal) => {
    setSelectedMealForReplace(meal);
    setIsReplaceModalOpen(true);
  };

  const handleToggleFavorite = (mealId) => {
    setFavorites((prev) => 
      prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDiet('all');
    setSelectedBudget('all');
    setHostelOnly(false);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-fade-slide-up">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
              42 Regional Dishes
            </span>
            <span className="text-xs font-semibold text-charcoal-500">
              North • South • East • West
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-forest-950">
            Indian Meal Planner & Balanced Plate Explorer
          </h2>
          <p className="text-xs text-charcoal-600 mt-1 max-w-xl leading-relaxed">
            Curated everyday Indian meals designed around traditional pulse-and-grain pairings, hostel kettle hacks, and realistic budgets (₹ / ₹₹ / ₹₹₹).
          </p>
        </div>

        {/* Safety & Honest Nutrition Badge */}
        <div className="p-3 bg-forest-50/70 border border-forest-100 rounded-2xl flex items-start gap-2.5 max-w-xs text-xs text-forest-950">
          <ShieldCheck className="w-4 h-4 text-forest-700 flex-shrink-0 mt-0.5" />
          <p className="leading-snug">
            <strong>Qualitative Only:</strong> We explain why foods fit a balanced plate without fabricated calorie or macro counts.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <MealFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedDiet={selectedDiet}
        onDietChange={setSelectedDiet}
        selectedBudget={selectedBudget}
        onBudgetChange={setSelectedBudget}
        hostelOnly={hostelOnly}
        onHostelOnlyToggle={() => setHostelOnly(!hostelOnly)}
        onResetFilters={handleResetFilters}
        totalResultsCount={filteredMeals.length}
      />

      {/* Meals Grid */}
      {filteredMeals.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-charcoal-100 shadow-soft space-y-3">
          <UtensilsCrossed className="w-10 h-10 mx-auto text-charcoal-300" />
          <h3 className="text-base font-bold text-charcoal-800">
            No matching meals found
          </h3>
          <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
            Try loosening your filters or resetting search terms to see all 42 regional options.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-forest-900 text-white rounded-xl text-xs font-bold shadow-subtle"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMeals.map((meal) => {
            const isUserAllergic = userAllergens.some((alg) => 
              meal.allergens.includes(alg.toLowerCase())
            );

            return (
              <MealCard
                key={meal.id}
                meal={meal}
                onReplaceMeal={handleOpenReplace}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={favorites.includes(meal.id)}
                isUserAllergic={isUserAllergic}
              />
            );
          })}
        </div>
      )}

      {/* Disclaimer Banner */}
      <div className="p-4 bg-cream-100/70 rounded-2xl border border-cream-300/60 text-center text-xs text-charcoal-500">
        * PoshanPath AI provides culinary lifestyle inspiration. This is not medical or clinical allergy advice.
      </div>

      {/* Replace Modal */}
      <MealReplaceModal
        isOpen={isReplaceModalOpen}
        onClose={() => setIsReplaceModalOpen(false)}
        selectedMeal={selectedMealForReplace}
        currentGoals={currentGoals}
        onConfirmReplace={(slot, meal) => {
          onReplaceMealInPlan(slot, meal);
        }}
      />
    </div>
  );
}
