import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  UploadCloud,
  FileSpreadsheet,
  BarChart3,
  ShoppingBag,
  Cpu,
  Network,
  Settings,
  AlertTriangle,
  Layers,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar: React.FC = () => {
  const { skus, charts, selectedSkuId } = useApp();

  // Count unreviewed anomalies across all charts
  const totalAnomalies = Object.values(charts).reduce(
    (count, chart) => count + chart.anomalies.filter(a => a.status === 'flagged').length,
    0
  );

  const navItems = [
    { to: '/', label: 'Overview & Story', icon: LayoutDashboard, exact: true },
    { to: '/seller/upload', label: 'Upload SKU (AI Pipeline)', icon: UploadCloud },
    {
      to: `/seller/chart/${selectedSkuId}`,
      label: 'Dynamic Size Chart',
      icon: FileSpreadsheet,
      badge: totalAnomalies > 0 ? `${totalAnomalies} Anomaly` : undefined,
      badgeColor: 'amber'
    },
    { to: '/seller/analytics', label: 'Returns & Impact Analytics', icon: BarChart3 },
    {
      to: '/fit-assistant',
      label: 'Shopper Fit Assistant',
      icon: ShoppingBag,
      highlight: true
    },
    { to: '/system/console', label: 'API & Routing Console', icon: Cpu },
    { to: '/architecture', label: 'Microservices Architecture', icon: Network },
    { to: '/settings', label: 'Settings & Datasets', icon: Settings }
  ];

  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col border-r border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 min-h-[calc(100vh-4rem)]">
      {/* Persona Label */}
      <div className="px-3.5 py-2.5 mb-3 rounded-2xl bg-slate-100/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            Seller Console
          </span>
        </div>
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 font-mono border border-teal-500/20">
          PRO
        </span>
      </div>

      {/* Navigation List */}
      <nav className="space-y-1 flex-1">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            className={({ isActive }) =>
              `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-teal-500/10 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30 shadow-xs'
                  : item.highlight
                  ? 'text-rose-700 dark:text-rose-300 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
              }`
            }
          >
            <div className="flex items-center gap-3 min-w-0">
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </div>
            {item.badge && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1 shrink-0 ml-1">
                <AlertTriangle className="w-2.5 h-2.5" />
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Quick Catalog Stats Box */}
      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-teal-500/5 via-slate-100/50 to-indigo-500/5 dark:from-teal-500/10 dark:via-slate-800/40 dark:to-indigo-500/10 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              Catalog Ready
            </span>
            <span className="font-mono text-teal-600 dark:text-teal-400 font-bold">
              {skus.length} SKUs
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
            All charts calibrated with Bayesian priors & edge landmark vectors.
          </p>
        </div>
      </div>
    </aside>
  );
};
