import React from 'react';
import { Database, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { PrivacyBadge } from '../common/PrivacyBadge';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md py-6 px-4 sm:px-6 lg:px-8 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
          <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
            <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            FitChart AI
          </div>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">·</span>
          <span>AI-Powered Dynamic Sizing Engine</span>
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">·</span>
          <span className="font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Microservices Online
          </span>
        </div>

        {/* Dataset attributions */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-center text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Database className="w-3.5 h-3.5 text-indigo-500" />
            ModCloth & RentTheRunway Fit Corpora
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span>DeepFashion2 Landmarks</span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span>Indian Brand Standards</span>
        </div>

        <div className="flex items-center gap-3">
          <PrivacyBadge compact={true} />
        </div>
      </div>
    </footer>
  );
};
