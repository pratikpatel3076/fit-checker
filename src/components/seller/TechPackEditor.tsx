import React, { useState } from 'react';
import { FileSpreadsheet, Plus, RefreshCcw, Sparkles, Trash2, Upload } from 'lucide-react';
import { TechPackMeasurement } from '../../types';

interface TechPackEditorProps {
  measurements: TechPackMeasurement[];
  onChange: (updated: TechPackMeasurement[]) => void;
  category: string;
}

export const TechPackEditor: React.FC<TechPackEditorProps> = ({ measurements, onChange, category }) => {
  const isBottoms = category === 'bottoms';

  const updateCell = (index: number, field: keyof TechPackMeasurement, value: number) => {
    const next = [...measurements];
    next[index] = { ...next[index], [field]: value };
    onChange(next);
  };

  const addRow = () => {
    const sizeNames = ['3XL', '4XL', 'Custom'];
    const nextSize = sizeNames[measurements.length - 6] || `S-${measurements.length + 1}`;
    onChange([
      ...measurements,
      {
        size: nextSize,
        chest: isBottoms ? 0 : 46.0,
        waist: 40.0,
        hip: 49.0,
        length: 48.0,
        shoulder: 16.5
      }
    ]);
  };

  const removeRow = (index: number) => {
    if (measurements.length <= 1) return;
    onChange(measurements.filter((_, i) => i !== index));
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>Tech Pack Measurement Specifications (Inches)</span>
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Define baseline garment dimensions for pattern grading across size runs
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addRow}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Size Row</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm min-w-[640px]">
          <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-3">Size</th>
              {!isBottoms && <th className="py-3 px-3">Chest / Bust (in)</th>}
              <th className="py-3 px-3">Waist (in)</th>
              <th className="py-3 px-3">Hip (in)</th>
              <th className="py-3 px-3">Length (in)</th>
              <th className="py-3 px-3">{isBottoms ? 'Inseam (in)' : 'Shoulder (in)'}</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {measurements.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                  <input
                    type="text"
                    value={row.size}
                    onChange={e => {
                      const next = [...measurements];
                      next[idx].size = e.target.value;
                      onChange(next);
                    }}
                    className="w-16 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-center font-bold text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                  />
                </td>

                {!isBottoms && (
                  <td className="py-2.5 px-3">
                    <input
                      type="number"
                      step="0.5"
                      value={row.chest}
                      onChange={e => updateCell(idx, 'chest', parseFloat(e.target.value) || 0)}
                      className="w-24 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                    />
                  </td>
                )}

                <td className="py-2.5 px-3">
                  <input
                    type="number"
                    step="0.5"
                    value={row.waist}
                    onChange={e => updateCell(idx, 'waist', parseFloat(e.target.value) || 0)}
                    className="w-24 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                  />
                </td>

                <td className="py-2.5 px-3">
                  <input
                    type="number"
                    step="0.5"
                    value={row.hip}
                    onChange={e => updateCell(idx, 'hip', parseFloat(e.target.value) || 0)}
                    className="w-24 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                  />
                </td>

                <td className="py-2.5 px-3">
                  <input
                    type="number"
                    step="0.5"
                    value={row.length}
                    onChange={e => updateCell(idx, 'length', parseFloat(e.target.value) || 0)}
                    className="w-24 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                  />
                </td>

                <td className="py-2.5 px-3">
                  <input
                    type="number"
                    step="0.5"
                    value={isBottoms ? row.inseam || 30.0 : row.shoulder || 14.5}
                    onChange={e =>
                      updateCell(
                        idx,
                        isBottoms ? 'inseam' : 'shoulder',
                        parseFloat(e.target.value) || 0
                      )
                    }
                    className="w-24 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                  />
                </td>

                <td className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => removeRow(idx)}
                    disabled={measurements.length <= 1}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 dark:hover:bg-rose-500/15 disabled:opacity-30 transition-all cursor-pointer"
                    title="Remove size row"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
