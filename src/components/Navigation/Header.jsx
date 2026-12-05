import React from 'react';
import { ShieldCheck, Globe, Compass, Sparkles, HardDrive } from 'lucide-react';
import { translations } from '../../utils/translations.js';

export function Header({ 
  language = 'en', 
  onToggleLanguage, 
  onOpenTour, 
  onSimulateBusyDay,
  profile,
  activeTab
}) {
  const t = translations[language] || translations.en;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-charcoal-100 px-4 sm:px-8 py-3.5 flex items-center justify-between transition-all">
      {/* Left: Brand Identity & Active Section */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-forest-900 text-mint-400 font-black text-xl shadow-soft">
          P
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-forest-900 leading-tight">
              {t.appTitle}
            </h1>
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
              <Sparkles className="w-3 h-3 text-forest-700" />
              Demo Mode
            </span>
          </div>
          <p className="hidden sm:block text-xs text-charcoal-500 font-medium">
            {t.tagline}
          </p>
        </div>
      </div>

      {/* Right: Actions, Demo Tour, Offline Badge, Language Toggle */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Offline Badge */}
        <div 
          className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream-200 border border-cream-400/50 text-charcoal-700 text-xs font-medium"
          title="All data is stored in your browser localStorage. No external database or cookies."
        >
          <HardDrive className="w-3.5 h-3.5 text-forest-700" />
          <span>{t.offlineBadge}</span>
        </div>

        {/* Quick Demo Shortcut: Simulate Busy Day */}
        {onSimulateBusyDay && (
          <button
            onClick={onSimulateBusyDay}
            title="Pre-fills a missed walk with Busy schedule to demonstrate plan adaptation in seconds"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold shadow-subtle transition-all active:scale-95"
            id="simulate-busy-header-btn"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span className="hidden sm:inline">Simulate Busy Day</span>
            <span className="sm:hidden">Simulate</span>
          </button>
        )}

        {/* Guided Demo Tour Button */}
        {onOpenTour && (
          <button
            onClick={onOpenTour}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold shadow-soft transition-all active:scale-95"
            id="demo-tour-header-btn"
          >
            <Compass className="w-3.5 h-3.5 text-mint-400" />
            <span>{t.tour.button}</span>
          </button>
        )}

        {/* Language Toggle (EN / HI) */}
        <button
          onClick={onToggleLanguage}
          aria-label="Toggle language between English and Hindi"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-charcoal-100 hover:bg-charcoal-200 text-charcoal-800 text-xs font-bold transition-all focus:ring-2 focus:ring-forest-800"
          id="lang-toggle-btn"
        >
          <Globe className="w-3.5 h-3.5 text-charcoal-600" />
          <span>{language === 'en' ? 'हिन्दी' : 'English'}</span>
        </button>
      </div>
    </header>
  );
}
