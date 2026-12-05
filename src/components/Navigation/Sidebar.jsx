import React from 'react';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  UtensilsCrossed, 
  Bot, 
  CheckSquare, 
  TrendingUp, 
  UserCircle2, 
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { translations } from '../../utils/translations.js';

export function Sidebar({ activeTab, onSelectTab, language = 'en', onResetClick }) {
  const t = translations[language] || translations.en;

  const navItems = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'dailyPlan', label: t.nav.dailyPlan, icon: CalendarCheck, badge: "Adaptive" },
    { id: 'mealPlanner', label: t.nav.mealPlanner, icon: UtensilsCrossed, count: "42" },
    { id: 'coach', label: t.nav.coach, icon: Bot, badge: "Demo" },
    { id: 'habits', label: t.nav.habits, icon: CheckSquare },
    { id: 'insights', label: t.nav.insights, icon: TrendingUp },
    { id: 'profile', label: t.nav.profile, icon: UserCircle2 }
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-charcoal-100 min-h-screen p-4 flex-shrink-0">
      {/* Brand logo in sidebar */}
      <div className="flex items-center gap-3 px-3 py-4 mb-4 border-b border-charcoal-100">
        <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-forest-900 text-mint-400 font-extrabold text-2xl shadow-soft">
          🌱
        </div>
        <div>
          <span className="text-xl font-black text-forest-900 tracking-tight block">
            PoshanPath
          </span>
          <span className="text-[11px] font-semibold text-mint-600 uppercase tracking-widest block">
            AI Wellness Coach
          </span>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 space-y-1.5" aria-label="Main Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              id={`nav-${item.id}`}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-forest-900 text-white shadow-soft font-bold'
                  : 'text-charcoal-700 hover:bg-cream-200 hover:text-forest-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-mint-400' : 'text-charcoal-500'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-mint-400 text-forest-950' : 'bg-charcoal-100 text-charcoal-600'
                }`}>
                  {item.badge}
                </span>
              )}
              {item.count && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-forest-800 text-mint-300' : 'bg-charcoal-100 text-charcoal-600'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Reset & Safety Footer */}
      <div className="pt-4 border-t border-charcoal-100 space-y-3">
        <div className="bg-forest-50 p-3 rounded-2xl border border-forest-100">
          <div className="flex items-center gap-2 text-xs font-bold text-forest-900">
            <Sparkles className="w-4 h-4 text-forest-700" />
            <span>Rule-Based Engine</span>
          </div>
          <p className="text-[11px] text-charcoal-600 mt-1 leading-relaxed">
            Deterministic adaptation & safe guidance. No hallucinations.
          </p>
        </div>

        {onResetClick && (
          <button
            onClick={onResetClick}
            id="sidebar-reset-demo-btn"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-charcoal-500 hover:text-coral-600 hover:bg-coral-50 rounded-xl transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
        )}
      </div>
    </aside>
  );
}
