import React from 'react';
import {
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Zap
} from 'lucide-react';
import { MicroservicesDiagram } from '../components/architecture/MicroservicesDiagram';
import { PrivacyBadge } from '../components/common/PrivacyBadge';

export const ArchitecturePage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-bold font-mono">
              SYSTEM TOPOLOGY & GUARDRAILS
            </span>
            <PrivacyBadge compact={true} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Microservices Architecture & Sizing Engine
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            End-to-end technical flow: Multi-modal ingestion → Edge CV landmark extraction → Bayesian calibration → SLM/LLM tier dispatch.
          </p>
        </div>
      </div>

      {/* Main Microservices Flow Diagram & Interactive Spec */}
      <MicroservicesDiagram />

      {/* 3 Core Architectural Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="p-3 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 w-fit">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            1. Privacy-Preserving Embeddings
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Raw consumer and merchant photos are never written to disk or database. Computer vision inference runs on ephemeral edge memory using DeepFashion2 / VITON-HD landmark graphs, deleting image buffers immediately.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 w-fit">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            2. Dual SLM / LLM Tier Routing
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            High-frequency shopper recommendations execute via an ultra-fast SLM (&lt;150ms latency), while deep per-size explainability rationales route through an LLM reasoning tier to generate rich merchant justifications.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 w-fit">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            3. Bayesian Sizing Posterior
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Replaces brittle static numbers with continuous tolerance spans. Synthesizes material stretch physics (prior) with empirical ModCloth / RentTheRunway fit reviews (likelihood) to optimize sizing boundaries.
          </p>
        </div>
      </div>
    </div>
  );
};
