import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  Globe,
  Lock,
  Moon,
  RefreshCw,
  Ruler,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun
} from 'lucide-react';
import connectedDataSourcesData from '../data/connectedDataSources.json';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { DataSourceItem, Region, Unit } from '../types';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, setTheme } = useTheme();
  const { activeRegion, setActiveRegion, activeUnit, setActiveUnit } = useApp();
  const [dataSources] = useState<DataSourceItem[]>(connectedDataSourcesData as DataSourceItem[]);

  const totalRecords = dataSources.reduce((acc, ds) => acc + ds.rowCount, 0);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-bold font-mono">
              SYSTEM CONFIGURATION
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Settings & Connected Data Sources
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Configure appearance, localization defaults, and inspect connected training ontologies and brand specifications.
          </p>
        </div>
      </div>

      {/* Appearance & Localization Preferences */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Theme Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-500" />
            Appearance & Interface Theme
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all cursor-pointer ${
                theme === 'light'
                  ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-950/30 text-teal-800 dark:text-teal-200 ring-2 ring-teal-500/20 font-bold shadow-2xs'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Sun className="w-6 h-6 text-amber-500" />
              <span className="text-xs">Light Theme (Default)</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'border-teal-500 bg-teal-50/50 dark:bg-teal-950/30 text-teal-800 dark:text-teal-200 ring-2 ring-teal-500/20 font-bold shadow-2xs'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Moon className="w-6 h-6 text-indigo-400" />
              <span className="text-xs">Dark Theme</span>
            </button>
          </div>
        </div>

        {/* Units & Localization Defaults */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>Default Sizing Locale & Measurement Units</span>
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1.5">
                Default Measurement Unit:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['inches', 'cm'] as Unit[]).map(unit => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setActiveUnit(unit)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                      activeUnit === unit
                        ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {unit === 'inches' ? 'Inches (in)' : 'Centimeters (cm)'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1.5">
                Default Regional Standard:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['US', 'India', 'UK', 'EU', 'Asia'] as Region[]).map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setActiveRegion(r)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeRegion === r
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Connected Datasets & Ontologies Catalog */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span>Connected Fit Data Sources & Ontologies</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Verified ground-truth corpora for Bayesian priors, computer vision landmark vectors, and regional charts
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
            Total Corpus: {totalRecords.toLocaleString()} Records
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {dataSources.map(ds => (
            <div
              key={ds.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {ds.name}
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {ds.type}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold border border-emerald-500/20 shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  <span>Connected</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {ds.description}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-slate-700/60 text-[11px] font-mono">
                <span className="text-slate-500 dark:text-slate-400">
                  Corpus Size: <strong className="text-slate-900 dark:text-slate-200">{ds.rowCount.toLocaleString()} rows</strong>
                </span>
                <span className="text-teal-600 dark:text-teal-400 text-[10px]">
                  {ds.privacyLevel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
