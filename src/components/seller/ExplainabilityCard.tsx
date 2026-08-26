import React from 'react';
import { Bot, BrainCircuit, CheckCircle2, ChevronRight, HelpCircle, History, Sparkles, TrendingUp } from 'lucide-react';
import { SizeRationale } from '../../types';

interface ExplainabilityCardProps {
  rationale: SizeRationale;
  size: string;
  onClose?: () => void;
}

export const ExplainabilityCard: React.FC<ExplainabilityCardProps> = ({ rationale, size, onClose }) => {
  const { bayesianFactor, fabricFactor } = rationale;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-500/5 via-teal-500/5 to-purple-500/5 dark:from-indigo-950/30 dark:via-teal-950/20 dark:to-purple-950/30 border border-indigo-500/20 dark:border-indigo-500/30 shadow-lg shadow-indigo-500/5">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Explainability Rationale · Size {size}
              </h4>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-purple-500/15 text-purple-700 dark:text-purple-300 font-bold border border-purple-500/30">
                LLM Synthesis Tier
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Deterministic mathematical adjustments translated into transparent seller explanations
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/70 transition-all"
          >
            Dismiss
          </button>
        )}
      </div>

      {/* Primary Narrative Summary */}
      <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-4 shadow-2xs">
        <div className="flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
          <span>{rationale.summary}</span>
        </div>
      </div>

      {/* Measurement specific rationales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-4">
        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 block mb-1.5">
            Chest / Bust Rationale
          </span>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {rationale.chestRationale}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-1.5">
            Waist Calibration
          </span>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {rationale.waistRationale}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 block mb-1.5">
            Hip Drape & Flare
          </span>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {rationale.hipRationale}
          </p>
        </div>
      </div>

      {/* Bayesian Evidence Matrix */}
      <div className="p-3.5 rounded-2xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-indigo-500 shrink-0" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Historical Data Sample:
          </span>
          <span className="font-mono font-bold text-slate-900 dark:text-white">
            {bayesianFactor.sampleSize} ModCloth/RTR fit records
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-slate-600 dark:text-slate-300">
            Prior Exchange Rate:{' '}
            <strong className="text-rose-600 dark:text-rose-400 font-mono">
              {Math.round(bayesianFactor.historicalExchangeRate * 100)}%
            </strong>
          </span>
          <span className="text-slate-600 dark:text-slate-300">
            Runs Small Bias:{' '}
            <strong className="text-amber-600 dark:text-amber-400 font-mono">
              {Math.round(bayesianFactor.runsSmallScore * 100)}%
            </strong>
          </span>
          <span className="text-slate-600 dark:text-slate-300">
            Stretch Allowance:{' '}
            <strong className="text-teal-600 dark:text-teal-400 font-mono">
              {fabricFactor.stretchAllowanceInches > 0 ? `+${fabricFactor.stretchAllowanceInches}"` : `${fabricFactor.stretchAllowanceInches}"`}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
};
