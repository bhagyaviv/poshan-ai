import React from 'react';
import { Search, Filter, X, ShieldCheck } from 'lucide-react';

export function MealFilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedDiet,
  onDietChange,
  selectedBudget,
  onBudgetChange,
  hostelOnly,
  onHostelOnlyToggle,
  onResetFilters,
  totalResultsCount
}) {
  const categories = [
    { id: 'all', label: 'All Meals' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'snack', label: 'Snacks' },
    { id: 'dinner', label: 'Dinner' }
  ];

  const diets = [
    { id: 'all', label: 'All Diets' },
    { id: 'veg', label: 'Pure Veg' },
    { id: 'eggetarian', label: 'Eggetarian' },
    { id: 'non-veg', label: 'Non-Veg' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'gluten-free', label: 'Gluten-Free' }
  ];

  const budgets = [
    { id: 'all', label: 'All Budgets' },
    { id: '₹', label: '₹ (Under ₹40)' },
    { id: '₹₹', label: '₹₹ (₹40–₹90)' },
    { id: '₹₹₹', label: '₹₹₹ (₹90+)' }
  ];

  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || selectedDiet !== 'all' || selectedBudget !== 'all' || hostelOnly;

  return (
    <div className="bg-white rounded-3xl p-5 border border-charcoal-100 shadow-soft space-y-4">
      {/* Search Input & Results Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            id="meal-search-input"
            placeholder="Search by meal name or pantry staple (e.g. sattu, oats, poha, paneer)..."
            className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 bg-cream-50 rounded-2xl border border-charcoal-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 transition-all text-charcoal-800"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 text-xs font-semibold text-charcoal-500">
          <span>{totalResultsCount} authentic meals found</span>
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 text-xs text-coral-600 hover:text-coral-800 underline font-medium"
            >
              <X className="w-3 h-3" />
              <span>Clear filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Row 1: Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => onCategoryChange(c.id)}
            id={`filter-cat-${c.id}`}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === c.id
                ? 'bg-forest-900 text-white shadow-subtle'
                : 'bg-charcoal-50 text-charcoal-700 hover:bg-charcoal-100'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Filter Row 2: Dietary, Budget & Hostel Toggles */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-charcoal-100">
        {/* Diet Select */}
        <select
          value={selectedDiet}
          onChange={(e) => onDietChange(e.target.value)}
          id="filter-diet-select"
          className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-cream-50 border border-charcoal-200 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-800"
        >
          {diets.map((d) => (
            <option key={d.id} value={d.id}>{d.label}</option>
          ))}
        </select>

        {/* Budget Select */}
        <select
          value={selectedBudget}
          onChange={(e) => onBudgetChange(e.target.value)}
          id="filter-budget-select"
          className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-cream-50 border border-charcoal-200 text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-forest-800"
        >
          {budgets.map((b) => (
            <option key={b.id} value={b.id}>{b.label}</option>
          ))}
        </select>

        {/* Hostel Quick Hack Toggle */}
        <button
          onClick={onHostelOnlyToggle}
          id="filter-hostel-toggle"
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
            hostelOnly
              ? 'bg-mint-100 border-mint-400 text-forest-950 font-extrabold shadow-subtle'
              : 'bg-cream-50 border-charcoal-200 text-charcoal-600 hover:bg-charcoal-100'
          }`}
        >
          ⚡ Hostel & No-Cook Only
        </button>
      </div>
    </div>
  );
}
