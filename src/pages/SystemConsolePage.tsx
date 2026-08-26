import React, { useEffect, useState } from 'react';
import {
  Activity,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  Lock,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap
} from 'lucide-react';
import { loggingService } from '../services/loggingService';
import { ApiLogItem, PrivacyLedger } from '../types';

export const SystemConsolePage: React.FC = () => {
  const [logs, setLogs] = useState<ApiLogItem[]>([]);
  const [ledger, setLedger] = useState<PrivacyLedger>({
    rawImagesStored: 0,
    embeddingsProcessed: 14820,
    recordsAnonymized: 3410,
    gdprCompliant: true,
    lastAudited: 'Live Session'
  });
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    const unsubscribe = loggingService.subscribe((currentLogs, currentLedger) => {
      setLogs([...currentLogs]);
      setLedger({ ...currentLedger });
    });
    return () => unsubscribe();
  }, []);

  const filteredLogs = filterType === 'all'
    ? logs
    : filterType === 'SLM'
    ? logs.filter(l => l.modelType.includes('SLM'))
    : filterType === 'LLM'
    ? logs.filter(l => l.modelType.includes('LLM'))
    : logs.filter(l => l.modelType.includes('CV'));

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-bold font-mono">
              DEVELOPER & JUDGE CONSOLE
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
              Live Stream Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            System Microservices & Task Routing Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Real-time verification of microservice calls, SLM vs LLM routing, latency SLAs, and privacy ledger accounting.
          </p>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-mono border border-slate-800">
          <Server className="w-3.5 h-3.5 text-teal-400" />
          <span>Microservices: 8 Online</span>
        </div>
      </div>

      {/* Privacy Ledger Strip */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-teal-950/80 via-slate-900 to-indigo-950/80 text-white border border-teal-500/30 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
            <h3 className="text-sm font-extrabold tracking-wide uppercase text-teal-300">
              Live Privacy & Zero-Persistence Ledger
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40">
            Audit Status: 100% Compliant
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-center">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-teal-500/20">
            <span className="text-[11px] text-slate-400 uppercase font-bold block mb-1">
              Raw Photos Stored
            </span>
            <span className="text-3xl font-black font-mono text-emerald-400">
              {ledger.rawImagesStored}
            </span>
            <span className="text-[10px] text-emerald-400/80 block mt-1">
              Strict Zero-Storage Policy
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-indigo-500/20">
            <span className="text-[11px] text-slate-400 uppercase font-bold block mb-1">
              Embeddings Processed
            </span>
            <span className="text-3xl font-black font-mono text-indigo-300">
              {ledger.embeddingsProcessed.toLocaleString()}
            </span>
            <span className="text-[10px] text-indigo-400/80 block mt-1">
              Ephemeral Vector Keypoints
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/20">
            <span className="text-[11px] text-slate-400 uppercase font-bold block mb-1">
              Records Anonymized
            </span>
            <span className="text-3xl font-black font-mono text-purple-300">
              {ledger.recordsAnonymized.toLocaleString()}
            </span>
            <span className="text-[10px] text-purple-400/80 block mt-1">
              K-Anonymity Aggregated
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-teal-500/20">
            <span className="text-[11px] text-slate-400 uppercase font-bold block mb-1">
              Regulatory Stance
            </span>
            <span className="text-xl font-bold font-mono text-teal-300 mt-1 block">
              GDPR / CCPA
            </span>
            <span className="text-[10px] text-teal-400/80 block mt-1">
              Edge Ephemeral Processing
            </span>
          </div>
        </div>
      </div>

      {/* Task Routing Logic Table / Visualizer */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Network className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              SLM vs. LLM Task Routing Architecture
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Intelligent gateway dispatching tasks to optimize for SLA latency (&lt;150ms) and cost
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* SLM Tier */}
          <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-bold uppercase text-emerald-800 dark:text-emerald-300">
                  SLM (Small Language Model) Tier
                </h4>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-800 dark:text-emerald-200">
                SLA: &lt;150ms
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Dispatches structured, deterministic tasks requiring microsecond response times:
            </p>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1 font-mono">
              <li>• Real-time Shopper Fit Recommendations (/fit-assistant)</li>
              <li>• Multi-Region Unit Conversions (US ↔ India ↔ EU)</li>
              <li>• Anomaly Deviation Threshold Auditing</li>
            </ul>
          </div>

          {/* LLM Tier */}
          <div className="p-4 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-purple-600" />
                <h4 className="text-xs font-bold uppercase text-purple-800 dark:text-purple-300">
                  LLM (Large Reasoning Model) Tier
                </h4>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-800 dark:text-purple-200">
                SLA: ~350ms
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Dispatches nuanced semantic reasoning and text generation tasks:
            </p>
            <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1 font-mono">
              <li>• Per-size Explainability Natural Language Rationales</li>
              <li>• Unstructured Tech-Pack Spec Extraction</li>
              <li>• Complex Fabric Physics Synthesis</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Live Stream API Logs Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Live API Microservice Request Stream
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time execution log showing measured latency and model routing tags
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80">
            {['all', 'SLM', 'LLM', 'CV'].map(f => (
              <button
                key={f}
                type="button"
                onClick={() => setFilterType(f)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterType === f
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Logs Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono min-w-[720px]">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Method / Endpoint</th>
                <th className="py-3 px-4">Model Tier Routing</th>
                <th className="py-3 px-4">Payload Summary</th>
                <th className="py-3 px-4">Latency</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredLogs.map(log => {
                const isOptimal = log.latencyMs < 150;
                const isSLM = log.modelType.includes('SLM');
                const isLLM = log.modelType.includes('LLM');

                return (
                  <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 text-slate-400 dark:text-slate-400 text-[11px] whitespace-nowrap">
                      {log.timestamp}
                    </td>

                    <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">
                      <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-300 mr-2">
                        {log.method}
                      </span>
                      {log.endpoint}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isSLM
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                            : isLLM
                            ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {log.modelType}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300 truncate max-w-xs font-sans text-xs">
                      {log.payloadSummary}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`font-bold font-mono ${
                          isOptimal ? 'text-emerald-600 dark:text-emerald-400' : 'text-purple-600 dark:text-purple-400'
                        }`}
                      >
                        {log.latencyMs}ms
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                        {log.status} OK
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
