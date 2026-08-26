import React, { useState } from 'react';
import { Activity, ArrowRight, Gauge, Layers, Sliders, Sparkles } from 'lucide-react';
import { FabricSpec } from '../../types';

interface FabricStretchVisualizerProps {
  fabric: FabricSpec;
  sampleMeasurement?: number; // e.g. 36 inches
}

export const FabricStretchVisualizer: React.FC<FabricStretchVisualizerProps> = ({
  fabric,
  sampleMeasurement = 36.0
}) => {
  const [interactiveStretch, setInteractiveStretch] = useState<number>(fabric.stretchPercentage);

  const staticVal = sampleMeasurement;
  const stretchAllowance = (staticVal * (interactiveStretch / 100)).toFixed(1);
  const maxDynamicSpan = (staticVal + Number(stretchAllowance)).toFixed(1);
  const comfortEase = fabric.easeAllowance;

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Fabric Stretch & Elasticity Physics
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {fabric.name} ({fabric.composition})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 font-mono">
            Stretch: {interactiveStretch}%
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 font-mono">
            Recovery: {fabric.recoveryPercentage}%
          </span>
        </div>
      </div>

      {/* Before / After Silhouette Bar Visualizer */}
      <div className="space-y-4">
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
            <span>Static Pattern (No Stretch)</span>
            <span className="font-mono font-bold text-slate-900 dark:text-white">
              {staticVal.toFixed(1)}"
            </span>
          </div>
          <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-slate-400 dark:bg-slate-500 rounded-full w-[70%]" />
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-500/20">
          <div className="flex items-center justify-between text-xs font-semibold text-teal-700 dark:text-teal-300 mb-2">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-500" />
              Dynamic Bayesian Fit Span (With Stretch & Historical Returns)
            </span>
            <span className="font-mono font-bold text-teal-600 dark:text-teal-400">
              {staticVal.toFixed(1)}" – {maxDynamicSpan}" (+{stretchAllowance}" give)
            </span>
          </div>
          <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex">
            <div className="h-full bg-teal-500 rounded-l-full w-[70%]" />
            <div
              className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-r-full animate-pulse"
              style={{ width: `${Math.min(30, interactiveStretch * 1.2)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Interactive Stretch Simulation Slider */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
          <span className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
            <Sliders className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            Simulate Fabric Elasticity Variation
          </span>
          <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
            {interactiveStretch}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          step="1"
          value={interactiveStretch}
          onChange={e => setInteractiveStretch(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-600"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1.5 font-mono">
          <span>0% (Rigid Woven)</span>
          <span>15% (Comfort)</span>
          <span>30% (High Stretch)</span>
          <span>50% (Ultra Knit)</span>
        </div>
      </div>

      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
        <Layers className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
        <span className="leading-relaxed">
          <strong className="text-slate-800 dark:text-slate-200">Engineering Note: </strong>
          {fabric.description} Ease allowance factored: <strong>+{comfortEase}"</strong>.
        </span>
      </div>
    </div>
  );
};
