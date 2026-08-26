import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductShowcase } from '../components/shopper/ProductShowcase';
import { FitAssistantWidget } from '../components/shopper/FitAssistantWidget';
import { PrivacyBadge } from '../components/common/PrivacyBadge';

export const FitAssistantPage: React.FC = () => {
  const { skus, charts, selectedSkuId, setSelectedSkuId } = useApp();
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [assistantRecommendedSize, setAssistantRecommendedSize] = useState<string | undefined>(undefined);

  const currentSku = skus.find(s => s.id === selectedSkuId) || skus[0];
  const chartKey = Object.keys(charts).find(k => k === currentSku?.id || charts[k].skuId === currentSku?.id);
  const currentChart = chartKey ? charts[chartKey] : Object.values(charts)[0];

  const handleApplySize = (size: string) => {
    setSelectedSize(size);
    setAssistantRecommendedSize(size);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Demo Persona Header Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-rose-500/10 via-teal-500/10 to-indigo-500/10 dark:from-rose-950/30 dark:via-teal-950/30 dark:to-indigo-950/30 border border-rose-500/20 dark:border-rose-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-bold font-mono border border-rose-500/30">
              SHOPPER PERSONA EXPERIENCE
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> SLA Latency &lt; 150ms Guardrail
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            Embeddable Shopper Fit Assistant Demo (Storefront View)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Simulates a customer shopping on your e-commerce product page (PDP) finding their exact fit in milliseconds.
          </p>
        </div>

        {/* Garment Selector */}
        <div className="flex items-center gap-2 self-end md:self-center shrink-0">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Garment:</span>
          <select
            value={selectedSkuId}
            onChange={e => setSelectedSkuId(e.target.value)}
            className="text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 font-semibold text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-rose-500/40 cursor-pointer shadow-2xs"
          >
            {skus.map(sku => (
              <option key={sku.id} value={sku.id}>
                {sku.name} (${sku.price})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Two-Column Layout: Left PDP Showcase, Right Docked Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Product Details Page Showcase */}
        <div className="lg:col-span-7 space-y-6">
          <ProductShowcase
            sku={currentSku}
            chart={currentChart}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
            onOpenFitAssistant={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            recommendedSize={assistantRecommendedSize}
          />
        </div>

        {/* Right Side: Docked Fit Assistant Widget */}
        <div className="lg:col-span-5 sticky top-20">
          <FitAssistantWidget
            chart={currentChart}
            onApplySize={handleApplySize}
          />
        </div>
      </div>
    </div>
  );
};
