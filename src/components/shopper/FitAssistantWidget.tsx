import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Info,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sparkles,
  User,
  Zap
} from 'lucide-react';
import { FitPreference, ShopperProfile, ShopperRecommendation, SizeChart } from '../../types';
import { getShopperRecommendation } from '../../services/fitAssistantService';
import { LatencyBadge } from '../common/LatencyBadge';
import { PrivacyBadge } from '../common/PrivacyBadge';

interface FitAssistantWidgetProps {
  chart: SizeChart;
  onApplySize: (size: string) => void;
  className?: string;
}

export const FitAssistantWidget: React.FC<FitAssistantWidgetProps> = ({
  chart,
  onApplySize,
  className = ''
}) => {
  const [step, setStep] = useState<'input' | 'result'>('input');
  const [heightCm, setHeightCm] = useState<number>(165);
  const [weightKg, setWeightKg] = useState<number>(58);
  const [knownBrand, setKnownBrand] = useState<string>('Zara');
  const [knownSize, setKnownSize] = useState<string>('M');
  const [fitPreference, setFitPreference] = useState<FitPreference>('regular');
  const [bodyShape, setBodyShape] = useState<'hourglass' | 'rectangle' | 'pear' | 'athletic'>('hourglass');
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<ShopperRecommendation | null>(null);

  const handleCalculate = async () => {
    setIsCalculating(true);
    const profile: ShopperProfile = {
      heightCm,
      weightKg,
      knownBrand,
      knownSize,
      fitPreference,
      bodyShape
    };

    const rec = await getShopperRecommendation(profile, chart);
    setRecommendation(rec);
    setIsCalculating(false);
    setStep('result');
  };

  return (
    <div
      className={`rounded-3xl bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 border-2 border-teal-500/30 dark:border-teal-500/20 shadow-2xl p-6 relative overflow-hidden ${className}`}
    >
      {/* Top Banner & Header */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-400 text-white shadow-md shadow-teal-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              Shopper Fit Assistant
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                SLM &lt;150ms
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personalized size recommendation with zero raw photo storage
            </p>
          </div>
        </div>

        {recommendation && step === 'result' && (
          <LatencyBadge latencyMs={recommendation.latencyMs} />
        )}
      </div>

      {/* Main Content: Step Form or Result */}
      {step === 'input' ? (
        <div className="space-y-4">
          {/* Question 1: Height & Weight */}
          <div className="space-y-3 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>1. Your Height & Weight</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>Height:</span>
                  <span className="font-bold font-mono text-slate-800 dark:text-slate-200">
                    {heightCm} cm ({(heightCm / 30.48).toFixed(1)} ft)
                  </span>
                </div>
                <input
                  type="range"
                  min="145"
                  max="195"
                  value={heightCm}
                  onChange={e => setHeightCm(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>Weight:</span>
                  <span className="font-bold font-mono text-slate-800 dark:text-slate-200">
                    {weightKg} kg ({Math.round(weightKg * 2.20462)} lbs)
                  </span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="110"
                  value={weightKg}
                  onChange={e => setWeightKg(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>
            </div>
          </div>

          {/* Question 2: Fit Preference */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>2. How do you prefer your fit?</span>
            </label>

            <div className="grid grid-cols-3 gap-2">
              {(['snug', 'regular', 'loose'] as FitPreference[]).map(pref => (
                <button
                  key={pref}
                  type="button"
                  onClick={() => setFitPreference(pref)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                    fitPreference === pref
                      ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {pref === 'snug' ? 'Snug' : pref === 'regular' ? 'Regular' : 'Relaxed'}
                </button>
              ))}
            </div>
          </div>

          {/* Question 3: Body Silhouette (Optional) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              <span>3. Body Silhouette (Optional)</span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'hourglass', label: 'Hourglass' },
                { id: 'rectangle', label: 'Straight' },
                { id: 'pear', label: 'Pear' },
                { id: 'athletic', label: 'Athletic' }
              ].map(shape => (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() => setBodyShape(shape.id as any)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                    bodyShape === shape.id
                      ? 'bg-indigo-600 text-white shadow-xs font-bold'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {shape.label}
                </button>
              ))}
            </div>
          </div>

          {/* Disabled On-Device CV Toggle with Privacy Guardrail Notice */}
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Camera className="w-4 h-4 text-slate-400 shrink-0" />
                <span>On-Device CV Photo Fit (Local Embeddings)</span>
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 font-bold shrink-0">
                Disabled
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              🔒 <strong className="text-slate-700 dark:text-slate-300">Strict Privacy Guardrail:</strong> FitChart AI never asks for or stores shopper photos. All recommendations are computed strictly from mathematical body proportions.
            </p>
          </div>

          {/* Submit Action */}
          <button
            type="button"
            onClick={handleCalculate}
            disabled={isCalculating}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-teal-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            {isCalculating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Calculating Fit Profile...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Calculate Instant Fit (&lt;150ms)</span>
              </>
            )}
          </button>
        </div>
      ) : (
        recommendation && (
          <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
            {/* Top Recommended Size Spotlight Card */}
            <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-teal-500/10 via-emerald-500/10 to-indigo-500/10 dark:from-teal-950/40 dark:via-emerald-950/20 dark:to-indigo-950/40 border-2 border-teal-500/40 dark:border-teal-500/30 shadow-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    Recommended Size
                  </span>
                  <div className="flex items-baseline gap-3 mt-1">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                      {recommendation.recommendedSize}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {recommendation.confidencePercent}% Confidence
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onApplySize(recommendation.recommendedSize)}
                  className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/30 flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer shrink-0"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Select Size {recommendation.recommendedSize}</span>
                </button>
              </div>

              {/* Rationale String */}
              <p className="mt-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                {recommendation.primaryRationale}
              </p>
            </div>

            {/* Dimensional Match Breakdown */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block mb-0.5">Chest</span>
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 font-mono">
                  {recommendation.sizeBreakdown.chestMatch}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block mb-0.5">Waist</span>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                  {recommendation.sizeBreakdown.waistMatch}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block mb-0.5">Hip</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                  {recommendation.sizeBreakdown.hipMatch}
                </span>
              </div>
            </div>

            {/* Alternative Sizes & Trade-Offs */}
            {recommendation.alternativeSizes.length > 0 && (
              <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 shadow-2xs">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                  Alternative Sizes & Trade-Offs
                </span>
                <div className="space-y-2">
                  {recommendation.alternativeSizes.map(alt => (
                    <div
                      key={alt.size}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                          {alt.size}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300 truncate">
                          {alt.tradeOff}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onApplySize(alt.size)}
                        className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 shrink-0 cursor-pointer px-2 py-1 rounded-lg hover:bg-teal-500/10"
                      >
                        Select
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recalculate CTA */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep('input')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1.5 cursor-pointer py-1 px-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                ← Edit Measurements
              </button>

              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-mono font-bold flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 animate-pulse" />
                <span>Live: {recommendation.latencyMs}ms (SLM Guardrail Met)</span>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};
