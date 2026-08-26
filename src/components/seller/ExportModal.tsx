import React, { useState } from 'react';
import { Check, Copy, Download, FileCode, FileSpreadsheet, FileText, X } from 'lucide-react';
import { SizeChart } from '../../types';

interface ExportModalProps {
  chart: SizeChart;
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ chart, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState<'csv' | 'json' | 'shopify'>('csv');

  if (!isOpen) return null;

  const generateCsv = (): string => {
    let csv = 'Size,US_Size,UK_Size,EU_Size,India_Size,Chest_Min(in),Chest_Max(in),Waist_Min(in),Waist_Max(in),Hip_Min(in),Hip_Max(in),Length(in),Confidence(%)\n';
    chart.calculatedRows.forEach(r => {
      csv += `${r.size},${r.usSize},${r.ukSize},${r.euSize},${r.indiaSize},${r.chestMin},${r.chestMax},${r.waistMin},${r.waistMax},${r.hipMin},${r.hipMax},${r.length},${r.confidenceScore}\n`;
    });
    return csv;
  };

  const generateJson = (): string => {
    return JSON.stringify(chart, null, 2);
  };

  const getExportContent = (): string => {
    return format === 'csv' ? generateCsv() : generateJson();
  };

  const handleDownload = () => {
    const content = getExportContent();
    const blob = new Blob([content], { type: format === 'csv' ? 'text/csv' : 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${chart.skuId}_size_chart.${format === 'csv' ? 'csv' : 'json'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getExportContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5 animate-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Export Dynamic Size Chart
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {chart.title} (v{chart.version})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Selector */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80">
          <button
            type="button"
            onClick={() => setFormat('csv')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              format === 'csv'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
            <span>CSV (Spreadsheet/Catalog)</span>
          </button>
          <button
            type="button"
            onClick={() => setFormat('json')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              format === 'json'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileCode className="w-4 h-4 text-indigo-500" />
            <span>JSON (API Payload)</span>
          </button>
        </div>

        {/* Preview Area */}
        <div className="relative">
          <pre className="p-4 bg-slate-950 text-slate-200 text-xs font-mono rounded-2xl overflow-x-auto max-h-56 border border-slate-800 leading-relaxed">
            {getExportContent()}
          </pre>
          <button
            type="button"
            onClick={handleCopy}
            className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer shadow-xs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/30 flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download File ({format.toUpperCase()})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
