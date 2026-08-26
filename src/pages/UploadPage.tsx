import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  Globe,
  Layers,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { GarmentCategory, GarmentSKU, Region, TechPackMeasurement } from '../types';
import { TechPackEditor } from '../components/seller/TechPackEditor';
import { generateDynamicSizeChart, PIPELINE_STAGES } from '../services/fitEstimationService';
import { PrivacyBadge } from '../components/common/PrivacyBadge';

export const UploadPage: React.FC = () => {
  const navigate = useNavigate();
  const { fabrics, addSku, skus } = useApp();

  // Form State
  const [skuName, setSkuName] = useState<string>('Celeste Bias-Cut Satin Maxi Dress');
  const [skuCode, setSkuCode] = useState<string>(`CEL-SAT-${Math.floor(100 + Math.random() * 900)}`);
  const [category, setCategory] = useState<GarmentCategory>('dresses');
  const [imageUrl, setImageUrl] = useState<string>('https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80');
  const [selectedFabricId, setSelectedFabricId] = useState<string>(fabrics[0]?.id || 'fab_silk_satin');
  const [targetRegions, setTargetRegions] = useState<Region[]>(['US', 'UK', 'EU', 'India', 'Asia']);

  // Tech pack measurements state
  const [techPack, setTechPack] = useState<TechPackMeasurement[]>([
    { size: 'XS', chest: 32.0, waist: 25.0, hip: 35.0, length: 46.0, shoulder: 13.0 },
    { size: 'S', chest: 34.0, waist: 27.0, hip: 37.0, length: 46.5, shoulder: 13.5 },
    { size: 'M', chest: 36.0, waist: 29.0, hip: 39.0, length: 47.0, shoulder: 14.0 },
    { size: 'L', chest: 38.0, waist: 33.5, hip: 41.5, length: 47.5, shoulder: 14.5 },
    { size: 'XL', chest: 41.0, waist: 35.0, hip: 44.5, length: 48.0, shoulder: 15.0 },
    { size: 'XXL', chest: 44.0, waist: 38.0, hip: 47.5, length: 48.5, shoulder: 15.5 }
  ]);

  // Staged Processing State
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const selectedFabric = fabrics.find(f => f.id === selectedFabricId) || fabrics[0];

  const handleRegionToggle = (r: Region) => {
    if (targetRegions.includes(r)) {
      if (targetRegions.length > 1) setTargetRegions(targetRegions.filter(reg => reg !== r));
    } else {
      setTargetRegions([...targetRegions, r]);
    }
  };

  // Quick preset loader for hackathon demo
  const loadPreset = (presetSkuId: string) => {
    const found = skus.find(s => s.id === presetSkuId);
    if (found) {
      setSkuName(`${found.name} (Custom Upload)`);
      setSkuCode(`${found.skuCode}-NEW`);
      setCategory(found.category);
      setImageUrl(found.imageUrl);
      setSelectedFabricId(found.fabricId);
      setTechPack([...found.techPack]);
    }
  };

  // Submit and run pipeline
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setCurrentStageIndex(0);
    setElapsedSeconds(0);

    const timer = setInterval(() => {
      setElapsedSeconds(prev => Number((prev + 0.1).toFixed(1)));
    }, 100);

    const newSku: GarmentSKU = {
      id: `sku-gen-${Date.now().toString(36)}`,
      name: skuName,
      category,
      skuCode,
      imageUrl,
      price: 129.0,
      currency: 'USD',
      fabricId: selectedFabricId,
      description: `Premium ${category} garment calibrated with ${selectedFabric.name} and localized across ${targetRegions.join(', ')}.`,
      targetRegions,
      techPack,
      createdAt: new Date().toISOString(),
      status: 'ready'
    };

    try {
      const generatedChart = await generateDynamicSizeChart(
        newSku,
        selectedFabric,
        targetRegions,
        (stageIdx) => {
          setCurrentStageIndex(stageIdx);
        }
      );

      clearInterval(timer);
      addSku(newSku, generatedChart);

      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Fallback
      }

      // Small pause so user sees final 100% completion before redirect
      setTimeout(() => {
        setIsProcessing(false);
        navigate(`/seller/chart/${newSku.id}`);
      }, 700);
    } catch (error) {
      clearInterval(timer);
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-bold font-mono">
              STAGE 1 OF 2 · ONBOARDING
            </span>
            <PrivacyBadge compact={true} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            SKU Onboarding & Size Chart Pipeline
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Upload tech pack specs and garment photo to generate an AI-calibrated, localized size chart in under 10 seconds.
          </p>
        </div>

        {/* Demo Preset Quick-Fill Buttons */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-bold px-2">Preset:</span>
          <button
            type="button"
            onClick={() => loadPreset('sku-drs-001')}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-400 text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
          >
            Silk Dress
          </button>
          <button
            type="button"
            onClick={() => loadPreset('sku-btm-003')}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-400 text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
          >
            Stretch Jeans
          </button>
          <button
            type="button"
            onClick={() => loadPreset('sku-eth-004')}
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-500/10 hover:text-teal-600 dark:hover:text-teal-400 text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
          >
            Zari Kurti
          </button>
        </div>
      </div>

      {/* Main Processing Overlay or Form */}
      {isProcessing ? (
        <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border-2 border-teal-500/40 shadow-2xl space-y-6 animate-in fade-in zoom-in-95">
          {/* Header & Live Timer */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-400 text-white flex items-center justify-center shadow-lg shadow-teal-500/30 shrink-0">
                <Sparkles className="w-6 h-6 animate-spin" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Executing AI Sizing & Bayesian Pipeline
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Target generation SLA: &lt; 10 seconds (Simulated Microservices)
                </p>
              </div>
            </div>

            {/* Live Stopwatch Counter */}
            <div className="px-4 py-2 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-xl font-bold flex items-center gap-2 border border-slate-800 shadow-inner shrink-0">
              <Clock className="w-5 h-5 text-emerald-400 animate-pulse" />
              <span>{elapsedSeconds.toFixed(1)}s</span>
            </div>
          </div>

          {/* Staged Pipeline Checkpoints with minimum height to avoid layout shift */}
          <div className="space-y-3">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isDone = currentStageIndex > idx;
              const isCurrent = currentStageIndex === idx;

              return (
                <div
                  key={stage.stage}
                  className={`p-4 rounded-2xl border transition-all min-h-[72px] flex items-center justify-between gap-4 ${
                    isCurrent
                      ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-950/30 shadow-md scale-[1.01]'
                      : isDone
                      ? 'border-emerald-500/40 bg-emerald-50/20 dark:bg-emerald-950/10 text-slate-600 dark:text-slate-300'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 opacity-40'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : isCurrent ? (
                        <RefreshCw className="w-5 h-5 text-teal-600 dark:text-teal-400 animate-spin" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-400">
                          {stage.stage}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{stage.stageName}</span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/20 text-teal-700 dark:text-teal-300 animate-pulse">
                            Processing...
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400 shrink-0">
                    Step {stage.stage}/5
                  </span>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span>Pipeline Completion:</span>
              <span className="font-bold text-teal-600 dark:text-teal-400">
                {Math.min(100, Math.round(((currentStageIndex + 1) / PIPELINE_STAGES.length) * 100))}%
              </span>
            </div>
            <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-indigo-500 transition-all duration-300 rounded-full"
                style={{ width: `${Math.min(100, ((currentStageIndex + 1) / PIPELINE_STAGES.length) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Garment Meta & Photography */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>1. Garment Photography & Basic Metadata</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Garment Name / Title
                </label>
                <input
                  type="text"
                  required
                  value={skuName}
                  onChange={e => setSkuName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-teal-500/40 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  SKU Code
                </label>
                <input
                  type="text"
                  required
                  value={skuCode}
                  onChange={e => setSkuCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-mono focus:ring-2 focus:ring-teal-500/40 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Silhouette Category
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as GarmentCategory)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-teal-500/40 text-slate-900 dark:text-white cursor-pointer"
                >
                  <option value="dresses">Dresses & Gowns</option>
                  <option value="tops">Tops & Shirts</option>
                  <option value="bottoms">Bottoms & Jeans</option>
                  <option value="ethnic">Ethnic Wear & Kurtis</option>
                  <option value="outerwear">Outerwear & Blazers</option>
                </select>
              </div>
            </div>

            {/* Photo preview & upload simulate */}
            <div className="pt-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                Garment Front View Image URL
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500/40"
                />
                <div className="w-11 h-11 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 shrink-0">
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-400 mt-1.5">
                🔒 <strong className="text-slate-700 dark:text-slate-300">Privacy Note:</strong> Raw photos are never stored. Landmarks are converted ephemerally into vector graphs.
              </p>
            </div>
          </div>

          {/* Step 2: Tech Pack Measurement Editor */}
          <TechPackEditor
            measurements={techPack}
            onChange={setTechPack}
            category={category}
          />

          {/* Step 3: Fabric Spec & Stretch Factor */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>3. Fabric Composition & Elasticity Spec</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Select Fabric Material
                </label>
                <select
                  value={selectedFabricId}
                  onChange={e => setSelectedFabricId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-teal-500/40 text-slate-900 dark:text-white cursor-pointer"
                >
                  {fabrics.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.stretchPercentage}% stretch)
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-800 dark:text-slate-200">{selectedFabric.name}</span>
                  <span className="text-teal-600 dark:text-teal-400 font-mono">
                    Stretch: {selectedFabric.stretchPercentage}% · Recovery: {selectedFabric.recoveryPercentage}%
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 leading-relaxed">
                  {selectedFabric.description}
                </p>
              </div>
            </div>
          </div>

          {/* Step 4: Target Regions for Localization */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>4. Target Regions for Automatic Localization</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {(['US', 'UK', 'EU', 'India', 'Asia'] as Region[]).map(reg => {
                const isSelected = targetRegions.includes(reg);

                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => handleRegionToggle(reg)}
                    className={`py-3 px-3 rounded-2xl text-xs font-bold border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-teal-500 bg-teal-500/10 text-teal-700 dark:text-teal-300 ring-2 ring-teal-500/20'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="text-base mb-1">
                      {reg === 'India' ? '🇮🇳' : reg === 'US' ? '🇺🇸' : reg === 'UK' ? '🇬🇧' : reg === 'EU' ? '🇪🇺' : '🌏'}
                    </div>
                    <span>{reg} Standards</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-teal-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Generate AI Size & Fit Chart (&lt; 10 Seconds)</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
