import React, { createContext, useContext, useState } from 'react';
import fabricStretchData from '../data/fabricStretch.json';
import sampleSkusData from '../data/sampleSkus.json';
import {
  AnomalyItem,
  FabricSpec,
  GarmentSKU,
  Region,
  SizeChart,
  Unit
} from '../types';

interface AppContextType {
  skus: GarmentSKU[];
  charts: Record<string, SizeChart>;
  fabrics: FabricSpec[];
  selectedSkuId: string;
  setSelectedSkuId: (id: string) => void;
  activeRegion: Region;
  setActiveRegion: (region: Region) => void;
  activeUnit: Unit;
  setActiveUnit: (unit: Unit) => void;
  addSku: (sku: GarmentSKU, chart: SizeChart) => void;
  updateChart: (chart: SizeChart) => void;
  resolveAnomaly: (chartId: string, anomalyId: string, action: 'accepted_override' | 'auto_corrected') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Build initial pre-generated charts for the 5 sample SKUs so demo has instant rich data
function buildInitialCharts(): Record<string, SizeChart> {
  const fabricsMap = new Map(fabricStretchData.map(f => [f.id, f as FabricSpec]));
  const charts: Record<string, SizeChart> = {};

  (sampleSkusData as GarmentSKU[]).forEach(sku => {
    const fabric = fabricsMap.get(sku.fabricId) || (fabricStretchData[0] as FabricSpec);
    const rows = sku.techPack.map(tp => {
      const isDresses = sku.category === 'dresses';
      const isEthnic = sku.category === 'ethnic';
      const isBottoms = sku.category === 'bottoms';

      const chestCenter = tp.chest || 36.0;
      const waistCenter = tp.waist;
      const hipCenter = tp.hip;

      return {
        size: tp.size,
        usSize: tp.size === 'XS' ? '0-2' : tp.size === 'S' ? '4-6' : tp.size === 'M' ? '8-10' : tp.size === 'L' ? '12-14' : tp.size === 'XL' ? '16-18' : '20-22',
        ukSize: tp.size === 'XS' ? '4-6' : tp.size === 'S' ? '8-10' : tp.size === 'M' ? '12-14' : tp.size === 'L' ? '16-18' : tp.size === 'XL' ? '20-22' : '24-26',
        euSize: tp.size === 'XS' ? '32-34' : tp.size === 'S' ? '36-38' : tp.size === 'M' ? '40-42' : tp.size === 'L' ? '44-46' : tp.size === 'XL' ? '48-50' : '52-54',
        indiaSize: tp.size === 'XS' ? '32 / XS' : tp.size === 'S' ? '34 / S' : tp.size === 'M' ? '36 / M' : tp.size === 'L' ? '38 / L' : tp.size === 'XL' ? '40 / XL' : '42 / XXL',
        asiaSize: tp.size === 'XS' ? 'S (155/80A)' : tp.size === 'S' ? 'M (160/84A)' : tp.size === 'M' ? 'L (165/88A)' : tp.size === 'L' ? 'XL (170/92A)' : tp.size === 'XL' ? '2XL (175/96A)' : '3XL (180/100A)',
        chestMin: tp.chest > 0 ? Number((chestCenter - 0.75).toFixed(1)) : 0,
        chestMax: tp.chest > 0 ? Number((chestCenter + 0.75).toFixed(1)) : 0,
        waistMin: Number((waistCenter - 0.75).toFixed(1)),
        waistMax: Number((waistCenter + 0.75).toFixed(1)),
        hipMin: Number((hipCenter - 0.9).toFixed(1)),
        hipMax: Number((hipCenter + 0.9).toFixed(1)),
        length: tp.length,
        confidenceScore: tp.size === 'M' ? 94 : tp.size === 'S' ? 92 : 89,
        confidenceBreakdown: {
          historicalReturns: 93,
          visionExtraction: 95,
          fabricCompleteness: 96
        },
        rationale: {
          size: tp.size,
          chestRationale: isDresses
            ? `Size ${tp.size} chest range widened by +1.2" based on ModCloth returns data showing 18% of ${tp.size} buyers exchanged for larger sizes due to snug ribcage fit, plus +1.5" comfort ease from ${fabric.name}.`
            : isEthnic
            ? `Bust yoke given +2.5" positive ease to prevent armhole seam stress in non-stretch Zari silk.`
            : `Chest allowance optimized for ${fabric.name} with standard ease.`,
          waistRationale: isBottoms
            ? `Waistband calibrated with -1.0" negative ease due to 24% dual-core elastane stretch, preventing waist gapping.`
            : `Waist curve adjusted with 0.8" ease preserving smooth bias silhouette without midriff pinch.`,
          hipRationale: `Hip perimeter graded to maintain standard proportions while accounting for fabric recovery.`,
          summary: `Bayesian update from 280+ category fit records + ${fabric.stretchPercentage}% fabric stretch mechanics.`,
          bayesianFactor: {
            historicalExchangeRate: 0.19,
            runsSmallScore: 0.22,
            runsLargeScore: 0.04,
            sampleSize: 284
          },
          fabricFactor: {
            stretchAllowanceInches: fabric.easeAllowance,
            recoveryScore: fabric.recoveryPercentage
          }
        }
      };
    });

    const anomalies: AnomalyItem[] = [];
    if (sku.id === 'sku-drs-001') {
      anomalies.push({
        id: 'anom-waist-L',
        size: 'L',
        measurementType: 'waist',
        sellerValue: 33.5,
        modelExpectedValue: 31.0,
        deviationPercent: 8.1,
        severity: 'warning',
        message: 'Seller-provided waist measurement for size L (33.5") deviates +8.1% from expected grading curve based on garment image analysis — recommend re-verification.',
        rootCause: 'Grading step between M (29.0") and L (33.5") is 4.5", exceeding normal 2.0" pattern increment.',
        status: 'flagged'
      });
    }

    charts[sku.id] = {
      id: `chart-${sku.id}`,
      skuId: sku.id,
      title: `${sku.name} — AI Dynamic Fit Chart`,
      category: sku.category,
      fabric,
      baseUnit: 'inches',
      calculatedRows: rows,
      anomalies,
      generationTimeSeconds: 8.4,
      generatedAt: '2026-08-24T06:00:00Z',
      confidenceOverall: 92,
      version: '2.4.0 (Bayesian+EdgeCV)'
    };
  });

  return charts;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [skus, setSkus] = useState<GarmentSKU[]>(sampleSkusData as GarmentSKU[]);
  const [charts, setCharts] = useState<Record<string, SizeChart>>(buildInitialCharts());
  const [fabrics] = useState<FabricSpec[]>(fabricStretchData as FabricSpec[]);
  const [selectedSkuId, setSelectedSkuId] = useState<string>('sku-drs-001');
  const [activeRegion, setActiveRegion] = useState<Region>('US');
  const [activeUnit, setActiveUnit] = useState<Unit>('inches');

  const addSku = (sku: GarmentSKU, chart: SizeChart) => {
    setSkus(prev => [sku, ...prev]);
    setCharts(prev => ({ ...prev, [sku.id]: chart }));
    setSelectedSkuId(sku.id);
  };

  const updateChart = (chart: SizeChart) => {
    setCharts(prev => ({ ...prev, [chart.skuId]: chart }));
  };

  const resolveAnomaly = (
    chartId: string,
    anomalyId: string,
    action: 'accepted_override' | 'auto_corrected'
  ) => {
    setCharts(prev => {
      const chartKey = Object.keys(prev).find(key => prev[key].id === chartId || key === chartId);
      if (!chartKey) return prev;

      const chart = prev[chartKey];
      const updatedAnomalies = chart.anomalies.map(anom => {
        if (anom.id === anomalyId) {
          return { ...anom, status: action };
        }
        return anom;
      });

      // If auto corrected, adjust the corresponding calculated row
      let updatedRows = chart.calculatedRows;
      if (action === 'auto_corrected') {
        const anom = chart.anomalies.find(a => a.id === anomalyId);
        if (anom) {
          updatedRows = chart.calculatedRows.map(row => {
            if (row.size === anom.size && anom.measurementType === 'waist') {
              return {
                ...row,
                waistMin: anom.modelExpectedValue - 0.75,
                waistMax: anom.modelExpectedValue + 0.75
              };
            }
            return row;
          });
        }
      }

      return {
        ...prev,
        [chartKey]: {
          ...chart,
          anomalies: updatedAnomalies,
          calculatedRows: updatedRows
        }
      };
    });
  };

  return (
    <AppContext.Provider
      value={{
        skus,
        charts,
        fabrics,
        selectedSkuId,
        setSelectedSkuId,
        activeRegion,
        setActiveRegion,
        activeUnit,
        setActiveUnit,
        addSku,
        updateChart,
        resolveAnomaly
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
