import React from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw, ShieldAlert, Sparkles, XCircle } from 'lucide-react';
import { AnomalyItem } from '../../types';

interface AnomalyAlertBannerProps {
  anomalies: AnomalyItem[];
  onResolve: (anomalyId: string, action: 'accepted_override' | 'auto_corrected') => void;
}

export const AnomalyAlertBanner: React.FC<AnomalyAlertBannerProps> = ({ anomalies, onResolve }) => {
  if (!anomalies || anomalies.length === 0) return null;

  const flagged = anomalies.filter(a => a.status === 'flagged');
  const resolved = anomalies.filter(a => a.status !== 'flagged');

  if (flagged.length === 0 && resolved.length === 0) return null;

  return (
    <div className="mb-6 space-y-3">
      {flagged.map(anom => (
        <div
          key={anom.id}
          className="p-5 rounded-3xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-rose-500/10 dark:from-amber-950/30 dark:via-slate-900 dark:to-rose-950/30 border-2 border-amber-500/40 dark:border-amber-500/30 shadow-lg shadow-amber-500/5"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5">
                <AlertTriangle className="w-5 h-5 animate-pulse" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-lg bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/30">
                    Flagged Measurement Anomaly
                  </span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Size {anom.size} · {anom.measurementType.toUpperCase()}
                  </span>
                  <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold font-mono">
                    Deviation: {anom.deviationPercent > 0 ? `+${anom.deviationPercent}%` : `${anom.deviationPercent}%`}
                  </span>
                </div>

                <p className="mt-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {anom.message}
                </p>

                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-700 dark:text-slate-200 font-semibold">Root Cause: </strong>
                  {anom.rootCause} (Seller input: {anom.sellerValue}" vs Model expected: {anom.modelExpectedValue}")
                </p>
              </div>
            </div>

            {/* Interactive Resolution Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 self-end md:self-center shrink-0">
              <button
                type="button"
                onClick={() => onResolve(anom.id, 'auto_corrected')}
                className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm shadow-teal-600/30 flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Auto-Correct to {anom.modelExpectedValue}"</span>
              </button>

              <button
                type="button"
                onClick={() => onResolve(anom.id, 'accepted_override')}
                className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Accept Seller Override</span>
              </button>
            </div>
          </div>
        </div>
      ))}

      {resolved.map(anom => (
        <div
          key={anom.id}
          className="p-4 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/20 border border-emerald-500/30 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between gap-3 shadow-2xs"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              <strong className="text-slate-900 dark:text-white">Size {anom.size} {anom.measurementType}:</strong>{' '}
              {anom.status === 'auto_corrected'
                ? `Auto-calibrated to model expectation (${anom.modelExpectedValue}"). Anomaly resolved.`
                : `Seller override accepted (${anom.sellerValue}"). Logged for production review.`}
            </span>
          </div>

          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 shrink-0">
            {anom.status === 'auto_corrected' ? 'Auto-Corrected' : 'Overridden'}
          </span>
        </div>
      ))}
    </div>
  );
};
