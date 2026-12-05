import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  CartesianGrid 
} from 'recharts';
import { 
  TrendingUp, 
  Lightbulb, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { 
  calculateConsistencyScore, 
  calculateStreaks, 
  getCategoryBreakdown, 
  generateDataDrivenInsights 
} from '../utils/insightsUtils.js';
import { formatDateLabel } from '../utils/dateUtils.js';

export function ProgressInsights({ historyLogs = [] }) {
  const consistencyScore = calculateConsistencyScore(historyLogs);
  const { currentStreak, longestStreak } = calculateStreaks(historyLogs);
  const categoryStats = getCategoryBreakdown(historyLogs);
  const insights = generateDataDrivenInsights(historyLogs);

  // Prepare 7-day / 10-day chart data sorted chronologically
  const chartData = [...historyLogs]
    .sort((a, b) => (a.date > b.date ? 1 : -1))
    .map((log) => ({
      date: formatDateLabel(log.date),
      rate: log.completionRate || 0,
      goals: `${log.completedGoals}/${log.totalGoals}`,
      isSample: !!log.isSampleData
    }));

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-fade-slide-up">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-forest-100 text-forest-900 border border-forest-200">
              Honest Data Analytics
            </span>
            <span className="text-xs font-semibold text-charcoal-500">
              Derived strictly from check-ins
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-forest-950">
            Progress & Behavioral Insights
          </h2>
          <p className="text-xs text-charcoal-600 mt-1 max-w-xl leading-relaxed">
            Transparent observations based on your daily recorded habits. No exaggerated calorie calculations or false clinical claims.
          </p>
        </div>

        {/* Consistency Overview Pill */}
        <div className="p-4 bg-forest-50 border border-forest-200 rounded-2xl flex items-center gap-4">
          <div>
            <span className="text-2xl font-black text-forest-950 block">
              {consistencyScore}%
            </span>
            <span className="text-[11px] font-bold text-forest-800 uppercase tracking-tight">
              Consistency Index
            </span>
          </div>
          <div className="border-l border-forest-200 pl-4">
            <span className="text-sm font-extrabold text-charcoal-800 block">
              {currentStreak} Days
            </span>
            <span className="text-[10px] text-charcoal-500 font-semibold uppercase">
              Current Streak
            </span>
          </div>
        </div>
      </div>

      {/* 2-Column Grid: Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Daily Completion Trend */}
        <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-charcoal-100">
            <div>
              <h3 className="text-sm font-extrabold text-charcoal-900">
                Daily Goal Adherence Trend (%)
              </h3>
              <p className="text-[11px] text-charcoal-500">
                Consistency across recorded check-ins
              </p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cream-200 text-charcoal-700">
              Sample Data Included
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            {chartData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-charcoal-400">
                No check-in data yet. Submit check-in to render chart.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#6B7280' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B7280' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#14532D', borderRadius: '12px', color: '#fff', fontSize: '11px', border: 'none' }}
                    formatter={(val) => [`${val}% Adherence`, 'Rate']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="rate" 
                    stroke="#14532D" 
                    strokeWidth={2.5} 
                    fillOpacity={1} 
                    fill="url(#colorRate)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Chart 2: Category Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-charcoal-100">
            <div>
              <h3 className="text-sm font-extrabold text-charcoal-900">
                Category Completion Rates
              </h3>
              <p className="text-[11px] text-charcoal-500">
                Meals, movement, hydration, sleep & habits
              </p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-forest-100 text-forest-900">
              Verified Breakdown
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            {categoryStats.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-charcoal-400">
                No categorical logs found.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6B7280' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B7280' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1F2937', borderRadius: '12px', color: '#fff', fontSize: '11px', border: 'none' }}
                    formatter={(val) => [`${val}% Completed`, 'Success Rate']}
                  />
                  <Bar 
                    dataKey="completionRate" 
                    fill="#34D399" 
                    radius={[6, 6, 0, 0]} 
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      {/* Honest Behavioral Insights Cards */}
      <div className="bg-white rounded-3xl p-6 border border-charcoal-100 shadow-soft space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-charcoal-100">
          <div>
            <h3 className="text-base font-extrabold text-charcoal-900 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <span>Data-Driven Behavioral Observations</span>
            </h3>
            <p className="text-xs text-charcoal-500">
              Generated only from patterns verified in your historical records
            </p>
          </div>
          <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-forest-50 text-forest-800 border border-forest-200">
            Rule-Derived
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map((ins) => (
            <div
              key={ins.id}
              className={`p-4 rounded-2xl border space-y-2 ${
                ins.type === 'positive' 
                  ? 'bg-forest-50/50 border-forest-200' 
                  : ins.type === 'actionable'
                  ? 'bg-amber-50/50 border-amber-200'
                  : 'bg-cream-50 border-charcoal-200'
              }`}
            >
              <div className="flex items-center gap-1.5">
                {ins.type === 'positive' ? (
                  <CheckCircle2 className="w-4 h-4 text-forest-700" />
                ) : ins.type === 'actionable' ? (
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                ) : (
                  <HelpCircle className="w-4 h-4 text-charcoal-500" />
                )}
                <h4 className="text-xs font-bold text-charcoal-900">
                  {ins.title}
                </h4>
              </div>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                {ins.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
