import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BarChart3,
  CheckCircle2,
  Clock,
  Filter,
  Layers,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Zap
} from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import {
  CATALOG_ANOMALIES_AUDIT,
  CONVERSION_LIFT_DATA,
  getFilteredReturnMetrics,
  MONTHLY_RETURNS_DATA,
  TIME_SAVINGS_BY_CATEGORY
} from '../services/analyticsService';
import { GarmentCategory, Region } from '../types';

export const AnalyticsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  const returnsData = getFilteredReturnMetrics(selectedCategory, selectedRegion);

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'dresses', label: 'Dresses' },
    { id: 'ethnic', label: 'Ethnic Kurtis' },
    { id: 'bottoms', label: 'Bottoms & Denim' },
    { id: 'tops', label: 'Tops & Shirts' },
    { id: 'outerwear', label: 'Outerwear' }
  ];

  const regions = [
    { id: 'all', label: 'All Regions' },
    { id: 'US', label: '🇺🇸 US Market' },
    { id: 'India', label: '🇮🇳 India Market' },
    { id: 'UK', label: '🇬🇧 UK Market' },
    { id: 'EU', label: '🇪🇺 EU Market' }
  ];

  return (
    <div className="space-y-8">
      {/* Top Header & Filters */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-bold font-mono">
              MERCHANT IMPACT & ROI
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Seller Returns & Performance Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Real-time business impact metrics: returns drop 20–28%, chart generation &lt;10s, and conversion lift.
          </p>
        </div>

        {/* Dynamic Filters */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 pl-2">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-semibold">Filter:</span>
          </div>

          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="text-xs bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 font-medium text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-teal-500/40 cursor-pointer"
          >
            {categories.map(c => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={selectedRegion}
            onChange={e => setSelectedRegion(e.target.value)}
            className="text-xs bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 font-medium text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-teal-500/40 cursor-pointer"
          >
            {regions.map(r => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Return Rate Drop"
          value="-28.4%"
          subValue="Baseline 34.2% → 23.8%"
          change="Saves $42,800/mo"
          changeType="positive"
          icon={TrendingDown}
          accentColor="teal"
          badge="Verified"
        />

        <StatCard
          title="Chart Creation Time"
          value="8.2 sec"
          subValue="Down from 45 minutes"
          change="99.7% Time Saved"
          changeType="positive"
          icon={Clock}
          accentColor="emerald"
          badge="Automated"
        />

        <StatCard
          title="Conversion Rate Lift"
          value="+18.4%"
          subValue="2.3% → 3.5% with Fit Assistant"
          change="+45% in W6"
          changeType="positive"
          icon={TrendingUp}
          accentColor="coral"
          badge="A/B Lift"
        />

        <StatCard
          title="Anomalies Prevented"
          value="98.2%"
          subValue="4 catalog defects caught"
          change="Zero Sizing Escalations"
          changeType="positive"
          icon={CheckCircle2}
          accentColor="indigo"
          badge="Defect Guard"
        />
      </div>

      {/* Primary Chart 1: Return Rate Before vs After AI Charts */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              Return Rate Trajectory (Before vs. After AI Dynamic Charts)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Demonstrates the 20–28% reduction in size-related returns post AI onboarding (March 2026)
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-slate-400">
              <span className="w-3 h-3 rounded-full bg-slate-400 inline-block" /> Legacy Static Charts
            </span>
            <span className="flex items-center gap-1 text-teal-500 font-bold">
              <span className="w-3 h-3 rounded-full bg-teal-500 inline-block" /> FitChart AI Dynamic
            </span>
          </div>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={returnsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
              <YAxis domain={[15, 42]} stroke="#94a3b8" fontSize={11} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderRadius: '12px',
                  border: '1px solid #334155',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Area
                type="monotone"
                dataKey="beforeRate"
                name="Legacy Static Chart Return Rate"
                stroke="#94a3b8"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#colorBefore)"
              />
              <Area
                type="monotone"
                dataKey="afterRate"
                name="FitChart AI Dynamic Return Rate"
                stroke="#0d9488"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorAfter)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid: Chart Creation Time Comparison & Conversion Rate Uplift */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Creation Time Comparison (45 min vs <10s) */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Chart Creation Time by Category
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manual sizing calculations (~45 min) vs AI Bayesian Generation (&lt;10s)
              </p>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              99.7% Faster
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={TIME_SAVINGS_BY_CATEGORY}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} unit="m" />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={10} width={90} />
                <Tooltip
                  formatter={(val, name) => [
                    name === 'manualMinutes' ? `${val} minutes` : `${val} seconds`,
                    name === 'manualMinutes' ? 'Manual Manual Time' : 'AI Gen Time'
                  ]}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    border: '1px solid #334155',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="manualMinutes" name="Manual Time (min)" fill="#cbd5e1" radius={[0, 6, 6, 0]} />
                <Bar dataKey="aiSeconds" name="AI Generation (sec)" fill="#0d9488" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Conversion Rate Lift */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-rose-500" />
                Weekly Conversion Lift with Fit Assistant
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Shoppers using the &lt;150ms Fit Assistant convert at 3.5% vs 2.4% baseline
              </p>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/10 text-rose-700 dark:text-rose-300">
              +45.8% Lift
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CONVERSION_LIFT_DATA} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[1.5, 4.5]} stroke="#94a3b8" fontSize={11} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    border: '1px solid #334155',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="withStaticChart"
                  name="Without AI Assistant"
                  stroke="#94a3b8"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="withAiChart"
                  name="With FitChart AI"
                  stroke="#f43f5e"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Catalog Anomaly Audit Resolution Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Catalog Measurement Anomaly Resolution Audit Log
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Historical record of pattern grading deviations detected and resolved prior to e-commerce publishing
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
            Audit Trail Active
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm min-w-[720px]">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">SKU Code</th>
                <th className="py-3 px-4">Garment Title</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Flagged Dimension</th>
                <th className="py-3 px-4">Deviation Note</th>
                <th className="py-3 px-4">Flagged Date</th>
                <th className="py-3 px-4 text-right">Status & Resolution</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {CATALOG_ANOMALIES_AUDIT.map(item => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">
                    {item.skuCode}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-800 dark:text-slate-200">
                    {item.garmentName}
                  </td>
                  <td className="py-3 px-4 capitalize text-slate-600 dark:text-slate-400">
                    {item.category}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-amber-600 dark:text-amber-400">
                    {item.measurement}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400 text-xs">
                    {item.deviation}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500 text-xs">
                    {item.flaggedDate}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                        item.status === 'resolved'
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20'
                          : item.status === 'overridden'
                          ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20'
                          : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20'
                      }`}
                    >
                      {item.status === 'resolved' ? (
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                      ) : null}
                      {item.status} ({item.resolvedBy})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
