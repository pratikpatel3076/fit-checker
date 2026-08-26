import React, { useState } from 'react';
import { Check, Heart, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
import { GarmentSKU, SizeChart } from '../../types';

interface ProductShowcaseProps {
  sku: GarmentSKU;
  chart?: SizeChart;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  onOpenFitAssistant: () => void;
  recommendedSize?: string;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  sku,
  chart,
  selectedSize,
  onSelectSize,
  onOpenFitAssistant,
  recommendedSize
}) => {
  const [selectedColor, setSelectedColor] = useState('Default Midnight');

  const availableSizes = chart ? chart.calculatedRows.map(r => r.size) : ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md">
      {/* Garment Image Showcase */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-inner group">
          <img
            src={sku.imageUrl}
            alt={sku.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
              {sku.category}
            </span>
            {recommendedSize && (
              <div className="px-3 py-1 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-xs font-extrabold shadow-lg shadow-teal-500/40 flex items-center gap-1.5 animate-bounce">
                <Sparkles className="w-3.5 h-3.5" />
                AI Recommends: {recommendedSize}
              </div>
            )}
          </div>

          <button className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:text-rose-500 transition-colors">
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* Thumbnail gallery */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map(idx => (
            <div
              key={idx}
              className={`aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                idx === 1 ? 'border-teal-500 ring-2 ring-teal-500/20' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={sku.imageUrl} alt="Thumbnail" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Product Details & Size Selector */}
      <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
              SKU: {sku.skuCode}
            </span>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
              <Star className="w-4 h-4 fill-amber-500" />
              <span>4.9 (142 reviews)</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {sku.name}
          </h1>

          <div className="flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              ${sku.price.toFixed(2)}
            </span>
            <span className="text-sm text-slate-400 line-through">
              ${(sku.price * 1.3).toFixed(2)}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold">
              Save 23%
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {sku.description}
          </p>

          {/* Size Selector Header with Fit Assistant CTA */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Select Size:
              </span>

              <button
                onClick={onOpenFitAssistant}
                className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 flex items-center gap-1.5 underline underline-offset-4"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Find My Size (AI Fit Assistant)
              </button>
            </div>

            {/* Size Buttons */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {availableSizes.map(size => {
                const isSelected = selectedSize === size;
                const isRecommended = recommendedSize === size;

                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onSelectSize(size)}
                    className={`relative py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md scale-105'
                        : isRecommended
                        ? 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-2 border-teal-500/50'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {size}
                    {isRecommended && (
                      <span className="absolute -top-1.5 -right-1 px-1.5 py-0.5 bg-teal-500 text-white text-[9px] font-black rounded-full shadow-xs">
                        BEST
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
              <Truck className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Free Express Delivery & Easy 30-day Exchanges</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
              <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Calibrated via FitChart Bayesian Engine</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <button
            type="button"
            className="flex-1 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm shadow-lg shadow-teal-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            Add to Bag {selectedSize ? `— Size ${selectedSize}` : ''}
          </button>

          <button
            type="button"
            onClick={onOpenFitAssistant}
            className="px-5 py-3.5 rounded-2xl border-2 border-teal-600/40 hover:border-teal-600 text-teal-700 dark:text-teal-300 font-bold text-xs flex items-center gap-2 transition-all hover:bg-teal-500/10 cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Fit Check</span>
          </button>
        </div>
      </div>
    </div>
  );
};
