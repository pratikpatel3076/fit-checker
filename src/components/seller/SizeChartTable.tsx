import React, { useState } from 'react';
import {
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  Globe,
  HelpCircle,
  Info,
  RefreshCw,
  Ruler,
  Sparkles,
  Zap
} from 'lucide-react';
import { CalculatedSizeRow, Region, SizeChart, Unit } from '../../types';
import { ExplainabilityCard } from './ExplainabilityCard';

interface SizeChartTableProps {
  chart: SizeChart;
  onRegenerate?: () => void;
  onExport?: () => void;
  isRegenerating?: boolean;
  activeRegion: Region;
  onRegionChange: (region: Region) => void;
  activeUnit: Unit;
  onUnitChange: (unit: Unit) => void;
}

export const SizeChartTable: React.FC<SizeChartTableProps> = ({
  chart,
  onRegenerate,
  onExport,
  isRegenerating = false,
  activeRegion,
  onRegionChange,
  activeUnit,
  onUnitChange
}) => {
  const [expandedSize, setExpandedSize] = useState<string | null>(chart.calculatedRows[1]?.size || chart.calculatedRows[0]?.size || null);
  const [hoveredConfidence, setHoveredConfidence] = useState<string | null>(null);

  // Conversion helper
  const convertVal = (inches: number): string => {
    if (inches === 0) return '—';
    if (activeUnit === 'cm') {
      return (inches * 2.54).toFixed(1);
    }
    return inches.toFixed(1);
  };

  const convertSpan = (min: number, max: number): string => {
    if (min === 0 && max === 0) return '—';
    if (activeUnit === 'cm') {
      return `${(min * 2.54).toFixed(1)} – ${(max * 2.54).toFixed(1)}`;
    }
    return `${min.toFixed(1)}" – ${max.toFixed(1)}"`;
  };

  const regions: Region[] = ['US', 'UK', 'EU', 'India', 'Asia'];

  return (
    <div className="space-y-4">
      {/* Top Action Bar: Region Tabs & Units Toggle & Export */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Region Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 lg:pb-0">
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 mr-2 shrink-0">
            <Globe className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>Region:</span>
          </div>
          {regions.map(r => (
            <button
              key={r}
              onClick={() => onRegionChange(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeRegion === r
                  ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {r === 'India' ? '🇮🇳 India' : r === 'US' ? '🇺🇸 US' : r === 'UK' ? '🇬🇧 UK' : r === 'EU' ? '🇪🇺 EU' : '🌏 Asia'}
            </button>
          ))}
        </div>

        {/* Units Toggle & Action Buttons */}
        <div className="flex items-center gap-3 self-end lg:self-center">
          {/* Unit Toggle */}
          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => onUnitChange('inches')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                activeUnit === 'inches'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Inches (in)
            </button>
            <button
              onClick={() => onUnitChange('cm')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                activeUnit === 'cm'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Centimeters (cm)
            </button>
          </div>

          {/* Export Button */}
          {onExport && (
            <button
              onClick={onExport}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              Export Chart
            </button>
          )}

          {/* Regenerate Button */}
          {onRegenerate && (
            <button
              onClick={onRegenerate}
              disabled={isRegenerating}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-xs font-bold shadow-sm shadow-teal-600/30 flex items-center gap-1.5 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
              {isRegenerating ? 'Recalibrating...' : 'Regenerate'}
            </button>
          )}
        </div>
      </div>

      {/* Main Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm min-w-[720px]">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Size Code</th>
                <th className="py-3.5 px-4">{activeRegion} Equivalent</th>
                <th className="py-3.5 px-4">Chest / Bust Span</th>
                <th className="py-3.5 px-4">Waist Dynamic Range</th>
                <th className="py-3.5 px-4">Hip Flare / Span</th>
                <th className="py-3.5 px-4">Garment Length</th>
                <th className="py-3.5 px-4">Confidence</th>
                <th className="py-3.5 px-4 text-right">Explainability</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {chart.calculatedRows.map(row => {
                const isExpanded = expandedSize === row.size;
                const regionSize =
                  activeRegion === 'US'
                    ? row.usSize
                    : activeRegion === 'UK'
                    ? row.ukSize
                    : activeRegion === 'EU'
                    ? row.euSize
                    : activeRegion === 'India'
                    ? row.indiaSize
                    : row.asiaSize;

                return (
                  <React.Fragment key={row.size}>
                    <tr
                      onClick={() => setExpandedSize(isExpanded ? null : row.size)}
                      className={`cursor-pointer transition-colors ${
                        isExpanded
                          ? 'bg-teal-50/50 dark:bg-teal-950/20'
                          : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      {/* Size Code */}
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-mono text-xs border border-slate-200 dark:border-slate-700">
                            {row.size}
                          </span>
                        </div>
                      </td>

                      {/* Regional Equivalent */}
                      <td className="py-3.5 px-4 font-semibold text-teal-700 dark:text-teal-300">
                        {regionSize}
                      </td>

                      {/* Chest Range */}
                      <td className="py-3.5 px-4 font-mono text-slate-800 dark:text-slate-200">
                        {convertSpan(row.chestMin, row.chestMax)}
                      </td>

                      {/* Waist Range */}
                      <td className="py-3.5 px-4 font-mono text-slate-800 dark:text-slate-200">
                        {convertSpan(row.waistMin, row.waistMax)}
                      </td>

                      {/* Hip Range */}
                      <td className="py-3.5 px-4 font-mono text-slate-800 dark:text-slate-200">
                        {convertSpan(row.hipMin, row.hipMax)}
                      </td>

                      {/* Length */}
                      <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-400">
                        {convertVal(row.length)} {activeUnit === 'cm' ? 'cm' : '"'}
                      </td>

                      {/* Confidence Badge & Tooltip */}
                      <td className="py-3.5 px-4 relative">
                        <div
                          onMouseEnter={() => setHoveredConfidence(row.size)}
                          onMouseLeave={() => setHoveredConfidence(null)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-xs font-bold cursor-help"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{row.confidenceScore}%</span>
                        </div>

                        {/* Breakdown Tooltip */}
                        {hoveredConfidence === row.size && (
                          <div className="absolute z-50 bottom-full mb-2 right-0 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto w-64 p-3.5 bg-slate-900/95 backdrop-blur-md text-white text-xs rounded-2xl shadow-2xl border border-slate-700 animate-in fade-in zoom-in-95 pointer-events-none">
                            <div className="font-bold text-teal-300 mb-1.5">
                              Confidence Breakdown ({row.confidenceScore}%)
                            </div>
                            <div className="space-y-1.5 text-[11px] text-slate-300">
                              <div className="flex justify-between items-center">
                                <span>Historical Returns Sample:</span>
                                <span className="font-mono font-bold text-emerald-400">
                                  {row.confidenceBreakdown.historicalReturns}%
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span>Vision Landmark Extraction:</span>
                                <span className="font-mono font-bold text-emerald-400">
                                  {row.confidenceBreakdown.visionExtraction}%
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span>Fabric Elasticity Spec:</span>
                                <span className="font-mono font-bold text-emerald-400">
                                  {row.confidenceBreakdown.fabricCompleteness}%
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Expand Action */}
                      <td className="py-3.5 px-4 text-right">
                        <button className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-400 transition-all">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                    </tr>

                    {/* Expandable Explainability Drawer */}
                    {isExpanded && (
                      <tr>
                        <td colSpan={8} className="p-4 sm:p-5 bg-slate-50/80 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800">
                          <ExplainabilityCard
                            rationale={row.rationale}
                            size={row.size}
                            onClose={() => setExpandedSize(null)}
                          />
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
