import React from 'react';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  UtensilsCrossed, 
  Bot, 
  CheckSquare, 
  TrendingUp, 
  UserCircle2 
} from 'lucide-react';
import { translations } from '../../utils/translations.js';

export function MobileTabBar({ activeTab, onSelectTab, language = 'en' }) {
  const t = translations[language] || translations.en;

  const tabs = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'dailyPlan', label: 'Plan', icon: CalendarCheck },
    { id: 'mealPlanner', label: 'Meals', icon: UtensilsCrossed },
    { id: 'coach', label: 'Coach', icon: Bot },
    { id: 'habits', label: 'Habits', icon: CheckSquare },
    { id: 'insights', label: 'Insights', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: UserCircle2 }
  ];

  return (
    <nav 
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-charcoal-200 px-2 py-1.5 flex items-center justify-around shadow-elevated"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            id={`mobile-nav-${tab.id}`}
            className={`flex flex-col items-center justify-center py-1 px-1.5 min-w-[46px] rounded-xl transition-all ${
              isActive 
                ? 'text-forest-900 font-bold scale-105' 
                : 'text-charcoal-500 hover:text-charcoal-800'
            }`}
          >
            <div className={`p-1 rounded-xl ${isActive ? 'bg-mint-100 text-forest-900' : ''}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-[50px]">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
