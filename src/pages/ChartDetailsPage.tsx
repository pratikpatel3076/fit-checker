import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileSpreadsheet,
  Globe,
  Layers,
  RefreshCw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Zap
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SizeChartTable } from '../components/seller/SizeChartTable';
import { FabricStretchVisualizer } from '../components/seller/FabricStretchVisualizer';
import { AnomalyAlertBanner } from '../components/seller/AnomalyAlertBanner';
import { ExportModal } from '../components/seller/ExportModal';
import { PrivacyBadge } from '../components/common/PrivacyBadge';
import { generateDynamicSizeChart } from '../services/fitEstimationService';

export const ChartDetailsPage: React.FC = () => {
  const { skuId } = useParams<{ skuId: string }>();
  const navigate = useNavigate();
  const {
    skus,
    charts,
    fabrics,
    activeRegion,
    setActiveRegion,
    activeUnit,
    setActiveUnit,
    updateChart,
    resolveAnomaly,
    selectedSkuId,
    setSelectedSkuId
  } = useApp();

  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);
  const [lastRegenTime, setLastRegenTime] = useState<number | null>(null);

  // Lookup current SKU and chart
  const currentSku = skus.find(s => s.id === (skuId || selectedSkuId)) || skus[0];
  const chartKey = Object.keys(charts).find(k => k === currentSku?.id || charts[k].skuId === currentSku?.id);
  const currentChart = chartKey ? charts[chartKey] : Object.values(charts)[0];

  const currentFabric = fabrics.find(f => f.id === currentSku?.fabricId) || fabrics[0];

  const handleRegenerate = async () => {
    if (!currentSku || !currentChart) return;
    setIsRegenerating(true);
    const start = performance.now();

    try {
      const refreshedChart = await generateDynamicSizeChart(
        currentSku,
        currentChart.fabric,
        currentSku.targetRegions
      );
      const elapsed = Number(((performance.now() - start) / 1000).toFixed(2));
      setLastRegenTime(elapsed);
      updateChart(refreshedChart);
    } catch (err) {
      console.error(err);
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleAnomalyResolution = (anomalyId: string, action: 'accepted_override' | 'auto_corrected') => {
    if (!currentChart) return;
    resolveAnomaly(currentChart.id, anomalyId, action);
  };

  if (!currentSku || !currentChart) {
    return (
      <div className="p-12 text-center space-y-4">
        <h2 className="text-xl font-bold">Chart not found</h2>
        <Link to="/seller/upload" className="text-teal-600 font-bold underline">
          Go to Upload SKU
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Metadata Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 shadow-sm">
            <img
              src={currentSku.imageUrl}
              alt={currentSku.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 uppercase">
                {currentSku.skuCode}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 capitalize">
                {currentSku.category}
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Generated in <strong>{currentChart.generationTimeSeconds}s</strong>
              </span>
              {lastRegenTime && (
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  (Recalibrated in {lastRegenTime}s)
                </span>
              )}
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {currentSku.name}
            </h1>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-2.5 self-end lg:self-center">
          <Link
            to="/fit-assistant"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-extrabold shadow-sm shadow-rose-500/20 flex items-center gap-1.5 transition-all hover:scale-105"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Test in Shopper Widget</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsExportOpen(true)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Export Spec</span>
          </button>
        </div>
      </div>

      {/* Flagged Anomaly Alert Banner */}
      <AnomalyAlertBanner
        anomalies={currentChart.anomalies}
        onResolve={handleAnomalyResolution}
      />

      {/* Centerpiece Size Chart Table with Region Tabs and Per-Size Explainability */}
      <SizeChartTable
        chart={currentChart}
        onRegenerate={handleRegenerate}
        onExport={() => setIsExportOpen(true)}
        isRegenerating={isRegenerating}
        activeRegion={activeRegion}
        onRegionChange={setActiveRegion}
        activeUnit={activeUnit}
        onUnitChange={setActiveUnit}
      />

      {/* Fabric Elasticity Physics & Silhouette Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <FabricStretchVisualizer
            fabric={currentChart.fabric}
            sampleMeasurement={currentChart.calculatedRows[2]?.chestMin || 36.0}
          />
        </div>

        {/* Dataset Reference & Model Calibration Box */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Bayesian Calibration Sources</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Ground-Truth Returns Data
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed mt-1.5">
              Size tolerances were computed against 275,000+ ModCloth / RentTheRunway fit records and verified against Indian Brand standards ({currentChart.fabric.name}).
            </p>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Overall Chart Confidence:</span>
              <strong className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">
                {currentChart.confidenceOverall}%
              </strong>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Privacy Guarantee:</span>
              <strong className="text-teal-600 dark:text-teal-400 font-mono font-bold">
                0 Raw Images Persisted
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      <ExportModal
        chart={currentChart}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />
    </div>
  );
};
