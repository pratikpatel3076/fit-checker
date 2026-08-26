import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, ShoppingBag, ShieldCheck, Cpu, UploadCloud, BarChart3, HelpCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ThemeToggle } from '../common/ThemeToggle';
import { PrivacyBadge } from '../common/PrivacyBadge';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { skus, selectedSkuId, setSelectedSkuId } = useApp();

  const isSellerRoute = location.pathname.startsWith('/seller');
  const isShopperRoute = location.pathname === '/fit-assistant';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 via-teal-500 to-emerald-400 flex items-center justify-center shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  FitChart<span className="text-teal-600 dark:text-teal-400">.AI</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20">
                  Demo MVP
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                Bayesian Sizing & Real-Time Fit Assistant
              </p>
            </div>
          </Link>

          {/* Quick SKU Switcher in Header for rapid judge demo */}
          <div className="hidden lg:flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Demo SKU:</span>
            <select
              value={selectedSkuId}
              onChange={e => {
                const newId = e.target.value;
                setSelectedSkuId(newId);
                if (location.pathname.startsWith('/seller/chart/')) {
                  navigate(`/seller/chart/${newId}`);
                }
              }}
              className="text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/40 cursor-pointer transition-all"
            >
              {skus.map(sku => (
                <option key={sku.id} value={sku.id}>
                  {sku.name} ({sku.category.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Navigation Links & Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Main Route Switchers */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/seller/upload"
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                location.pathname === '/seller/upload'
                  ? 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/30 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Upload SKU</span>
            </Link>

            <Link
              to={`/seller/chart/${selectedSkuId}`}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                location.pathname.startsWith('/seller/chart')
                  ? 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/30 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Size Chart</span>
            </Link>

            <Link
              to="/seller/analytics"
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                location.pathname === '/seller/analytics'
                  ? 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/30 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Analytics</span>
            </Link>

            <Link
              to="/system/console"
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                location.pathname === '/system/console'
                  ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>API Console</span>
            </Link>
          </nav>

          {/* Shopper Mode CTA Button */}
          <Link
            to="/fit-assistant"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white text-xs font-bold shadow-sm shadow-rose-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Shopper Widget</span>
            <span className="bg-white/20 text-[10px] px-1.5 py-0.5 rounded-full font-mono font-semibold">
              &lt;150ms
            </span>
          </Link>

          {/* Privacy Badge */}
          <div className="hidden xl:block">
            <PrivacyBadge compact={false} />
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
