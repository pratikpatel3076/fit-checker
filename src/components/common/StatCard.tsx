import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subValue?: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  accentColor?: 'teal' | 'coral' | 'indigo' | 'emerald' | 'amber';
  badge?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subValue,
  change,
  changeType = 'positive',
  icon: Icon,
  accentColor = 'teal',
  badge
}) => {
  const colorMap = {
    teal: {
      bg: 'bg-teal-500/10 dark:bg-teal-500/15',
      text: 'text-teal-600 dark:text-teal-400',
      border: 'border-teal-500/20',
      glow: 'group-hover:border-teal-500/40'
    },
    coral: {
      bg: 'bg-rose-500/10 dark:bg-rose-500/15',
      text: 'text-rose-600 dark:text-rose-400',
      border: 'border-rose-500/20',
      glow: 'group-hover:border-rose-500/40'
    },
    indigo: {
      bg: 'bg-indigo-500/10 dark:bg-indigo-500/15',
      text: 'text-indigo-600 dark:text-indigo-400',
      border: 'border-indigo-500/20',
      glow: 'group-hover:border-indigo-500/40'
    },
    emerald: {
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-500/20',
      glow: 'group-hover:border-emerald-500/40'
    },
    amber: {
      bg: 'bg-amber-500/10 dark:bg-amber-500/15',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-500/20',
      glow: 'group-hover:border-amber-500/40'
    }
  };

  const scheme = colorMap[accentColor];

  return (
    <div
      className={`group relative p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 ${scheme.glow}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase truncate">
              {title}
            </span>
            {badge && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                {badge}
              </span>
            )}
          </div>
          <div className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {value}
          </div>
        </div>

        <div className={`p-3 rounded-xl ${scheme.bg} ${scheme.text} shrink-0 transition-transform group-hover:scale-110`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {(subValue || change) && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs gap-2">
          {subValue ? (
            <span className="text-slate-500 dark:text-slate-400 truncate">
              {subValue}
            </span>
          ) : <span />}
          {change && (
            <span
              className={`font-semibold shrink-0 flex items-center gap-1 ${
                changeType === 'positive'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : changeType === 'negative'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {change}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
