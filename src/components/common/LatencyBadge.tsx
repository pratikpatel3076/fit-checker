import React from 'react';
import { Zap } from 'lucide-react';

interface LatencyBadgeProps {
  latencyMs: number;
  label?: string;
  subLabel?: string;
  showGlow?: boolean;
}

export const LatencyBadge: React.FC<LatencyBadgeProps> = ({
  latencyMs,
  label = 'Latency',
  subLabel = 'SLM Edge Guardrail (<150ms)',
  showGlow = true
}) => {
  const isOptimal = latencyMs < 150;

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold backdrop-blur-md transition-all ${
        isOptimal
          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
          : 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300'
      } ${showGlow && isOptimal ? 'shadow-[0_0_15px_rgba(16,185,129,0.2)]' : ''}`}
    >
      <div className="relative flex items-center justify-center">
        <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
        <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
      </div>
      <div className="flex items-center gap-1.5">
        <span className="font-bold tracking-tight">
          {label}: {latencyMs}ms
        </span>
        {subLabel && (
          <span className="opacity-75 hidden sm:inline text-[11px] font-normal border-l border-emerald-500/20 pl-1.5">
            {subLabel}
          </span>
        )}
      </div>
    </div>
  );
};
