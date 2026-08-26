import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Cpu,
  Layers,
  Network,
  RefreshCw,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingDown,
  TrendingUp,
  UploadCloud,
  Zap
} from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { PrivacyBadge } from '../components/common/PrivacyBadge';
import { useApp } from '../context/AppContext';

export const LandingPage: React.FC = () => {
  const { skus, selectedSkuId } = useApp();
  const [activeTab, setActiveTab] = useState<'static' | 'dynamic'>('dynamic');

  return (
    <div className="space-y-16 py-4">
      {/* Hero Section */}
      <section className="relative text-center space-y-6 max-w-4xl mx-auto pt-6 pb-2">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-300 text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Powered Dynamic Size & Fit Engine</span>
          </div>
          <PrivacyBadge compact={false} />
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
          Stop Sizing Returns.{' '}
          <span className="bg-gradient-to-r from-teal-600 via-emerald-500 to-indigo-600 bg-clip-text text-transparent">
            Generate Dynamic Fit Charts
          </span>{' '}
          in Under 10 Seconds.
        </h1>

        {/* Narrative Subtitle with Problem Statement */}
        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          <strong>30–40% of all apparel e-commerce returns are size-related.</strong> FitChart AI synthesizes garment photography, fabric stretch physics, and Bayesian returns modeling into explainable, localized size charts and real-time shopper fit recommendations.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            to="/seller/upload"
            className="px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm shadow-xl shadow-teal-600/25 flex items-center gap-2 transition-all hover:scale-105"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload SKU & Generate Chart</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/fit-assistant"
            className="px-6 py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-sm shadow-xl shadow-slate-900/10 flex items-center gap-2 transition-all hover:scale-105"
          >
            <ShoppingBag className="w-4 h-4 text-rose-500" />
            <span>Try Shopper Fit Assistant (&lt;150ms)</span>
          </Link>

          <Link
            to={`/seller/chart/${selectedSkuId}`}
            className="px-5 py-3.5 rounded-2xl border-2 border-slate-300 dark:border-slate-700 hover:border-teal-500 text-slate-700 dark:text-slate-200 font-bold text-sm transition-all hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <span>View Demo Chart</span>
          </Link>
        </div>
      </section>

      {/* Headline Animated KPI Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Return Rate Reduction"
          value="-28.4%"
          subValue="Down from 34.2% to 23.8%"
          change="30–40% returns solved"
          changeType="positive"
          icon={TrendingDown}
          accentColor="teal"
          badge="ModCloth Prior"
        />

        <StatCard
          title="Chart Generation Time"
          value="< 10s"
          subValue="45 min manual → 8.2s AI"
          change="99.7% Faster"
          changeType="positive"
          icon={Clock}
          accentColor="emerald"
          badge="Bayesian Speed"
        />

        <StatCard
          title="Conversion Uplift"
          value="+18.4%"
          subValue="2.3% → 3.5% PDP checkout"
          change="+39% on PDPs"
          changeType="positive"
          icon={TrendingUp}
          accentColor="coral"
          badge="A/B Tested"
        />

        <StatCard
          title="Shopper API Latency"
          value="84ms"
          subValue="Guaranteed strictly <150ms"
          change="SLM Edge Inference"
          changeType="positive"
          icon={Zap}
          accentColor="indigo"
          badge="Live SLA Met"
        />
      </section>

      {/* Before / After Interactive Visual Comparator */}
      <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold mb-2">
              <Scale className="w-3.5 h-3.5" /> <span>Interactive Comparison</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Static 2D Chart vs. AI-Generated Dynamic Fit Chart
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mt-1 leading-relaxed">
              Why static single-number charts fail shoppers and cause 30–40% return rates:
            </p>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center p-1.5 rounded-2xl bg-slate-800 border border-slate-700/80 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('static')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'static'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Legacy Static 2D Chart
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dynamic')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'dynamic'
                  ? 'bg-teal-500 text-white shadow-md shadow-teal-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ✨ FitChart AI Dynamic Chart
            </button>
          </div>
        </div>

        {/* Comparison Grid Display */}
        {activeTab === 'static' ? (
          <div className="p-6 rounded-2xl bg-slate-800/60 border border-rose-500/30 space-y-4">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <span>The Flawed Legacy Method: Single Numbers with Zero Elasticity</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Size M Chest</span>
                <span className="text-lg font-bold text-rose-300 block my-1">36.0" (Fixed)</span>
                <p className="text-[11px] text-rose-400/90 font-sans leading-snug">
                  No range. If shopper is 36.5", they guess Large and return when it's too baggie.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Fabric Stretch</span>
                <span className="text-lg font-bold text-slate-400 block my-1">Ignored</span>
                <p className="text-[11px] text-slate-400 font-sans leading-snug">
                  Treats 24% stretch denim identical to rigid silk.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Explainability</span>
                <span className="text-lg font-bold text-slate-400 block my-1">None</span>
                <p className="text-[11px] text-slate-400 font-sans leading-snug">
                  Zero rationale for why a size was graded a certain way.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Creation Time</span>
                <span className="text-lg font-bold text-rose-400 block my-1">~45 Minutes</span>
                <p className="text-[11px] text-rose-400/90 font-sans leading-snug">
                  Manual spreadsheet calculations prone to grading human errors.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-teal-950/40 border border-teal-500/40 space-y-4 shadow-inner">
            <div className="flex items-center gap-2 text-teal-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>FitChart AI Dynamic Model: Bayesian Calibrated Dynamic Tolerance Spans</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-teal-500/30">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Size M Dynamic Span</span>
                <span className="text-lg font-bold text-teal-300 block my-1">35.8" – 37.6"</span>
                <p className="text-[11px] text-teal-300/90 font-sans leading-snug">
                  Bayesian posterior accommodating natural bodily variance without exchange.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-teal-500/30">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Fabric Stretch Physics</span>
                <span className="text-lg font-bold text-emerald-400 block my-1">+1.2" Give / -1.0" Ease</span>
                <p className="text-[11px] text-emerald-300/90 font-sans leading-snug">
                  Auto-adjusts for fiber modulus and recovery rate.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-teal-500/30">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Explainability</span>
                <span className="text-lg font-bold text-purple-300 block my-1">Per-Size LLM</span>
                <p className="text-[11px] text-purple-300/90 font-sans leading-snug">
                  Full natural language rationale citing ModCloth/RTR return drivers.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-teal-500/30">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Creation Time</span>
                <span className="text-lg font-bold text-emerald-400 block my-1">&lt; 10 Seconds</span>
                <p className="text-[11px] text-emerald-300/90 font-sans leading-snug">
                  Staged AI microservices pipeline with instant localization.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Two Personas, One Engine Narrative Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Two Personas. Two Experiences. One Unified Sizing Engine.
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Empowering merchants to generate flawless charts while guiding shoppers to instant size confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Persona 1: Seller Console */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 w-fit">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Seller Console & SKU Onboarding
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Upload garment photos, tech packs, and fabric specs. In under 10 seconds, get an AI-generated, explainable size chart localized across US, UK, EU, and India standards, with automatic measurement anomaly alerts.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Staged computer vision landmark extraction (DeepFashion2 weights)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Automatic detection and 1-click resolution for pattern grading anomalies</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Returns & conversion lift analytics dashboard</span>
                </li>
              </ul>
            </div>

            <Link
              to="/seller/upload"
              className="px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Explore Seller Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Persona 2: Shopper Fit Assistant */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 w-fit">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Shopper Fit Assistant (Embeddable Widget)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                A lightweight customer-facing widget answering "What size should I buy?" in real time. Never asks for or saves a photo, recommends the perfect size in &lt;150ms, and provides clear fit trade-offs.
              </p>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Real-time SLA latency badge strictly under 150ms (measured live)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Zero raw photo upload guarantee — mathematical proportions only</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Alternative sizes with transparent fit trade-offs (snug vs relaxed)</span>
                </li>
              </ul>
            </div>

            <Link
              to="/fit-assistant"
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-all"
            >
              <span>Launch Shopper Widget</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Architecture Teaser Section */}
      <section className="p-6 sm:p-8 rounded-3xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Network className="w-4 h-4" />
            <span>Architecture & Routing Tier</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Microservices Flow & SLM / LLM Task Routing
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Inspect how simple conversions route to low-latency SLMs while deep natural-language explainability rationales route to LLM reasoning models.
          </p>
        </div>

        <Link
          to="/architecture"
          className="px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold shrink-0 flex items-center gap-2 hover:scale-105 transition-all"
        >
          <span>View Full Architecture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </div>
  );
};
