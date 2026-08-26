import React, { useState } from 'react';
import { ShieldCheck, Info } from 'lucide-react';

export const PrivacyBadge: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className = ''
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={() => setShowTooltip(prev => !prev)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-medium cursor-help transition-all hover:bg-teal-500/20"
      >
        <ShieldCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
        <span>{compact ? '0 Images Stored' : 'Privacy Guardrail: Zero Raw Images Stored'}</span>
        <Info className="w-3 h-3 opacity-60" />
      </div>

      {showTooltip && (
        <div className="absolute z-50 bottom-full mb-2.5 left-1/2 -translate-x-1/2 w-72 sm:w-80 max-w-[calc(100vw-2rem)] p-3.5 bg-slate-900/95 backdrop-blur-md text-white text-xs rounded-2xl shadow-2xl border border-slate-700/80 leading-relaxed pointer-events-none animate-in fade-in zoom-in-95 duration-150">
          <div className="font-bold text-teal-300 mb-1.5 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
            <span>Privacy-Preserving Architecture</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            FitChart AI never stores, transmits, or persists user photos or seller raw imagery.
            Computer vision landmark extraction operates purely via ephemeral edge embeddings (DeepFashion2 / VITON-HD vector graphs) and is deleted immediately from memory.
          </p>
          <div className="mt-2.5 pt-2 border-t border-slate-800 text-[10px] text-teal-400 font-mono font-semibold flex items-center gap-1">
            <span>Status:</span>
            <span className="text-slate-300">Fully GDPR & CCPA Compliant · 0 Image Footprint</span>
          </div>
        </div>
      )}
    </div>
  );
};
