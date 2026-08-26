import { CategoryTimeSavings, ConversionMetricPoint, ReturnMetricPoint } from '../types';

export interface CatalogAnomalyStatus {
  id: string;
  skuCode: string;
  garmentName: string;
  category: string;
  measurement: string;
  deviation: string;
  flaggedDate: string;
  status: 'resolved' | 'pending' | 'overridden';
  resolvedBy: string;
}

export const MONTHLY_RETURNS_DATA: ReturnMetricPoint[] = [
  { month: 'Jan', beforeRate: 36.4, afterRate: 36.4, industryAverage: 38.0 },
  { month: 'Feb', beforeRate: 35.8, afterRate: 35.8, industryAverage: 37.5 },
  { month: 'Mar (AI Onboarded)', beforeRate: 35.2, afterRate: 29.4, industryAverage: 37.0 },
  { month: 'Apr', beforeRate: 34.9, afterRate: 26.2, industryAverage: 37.2 },
  { month: 'May', beforeRate: 34.5, afterRate: 24.8, industryAverage: 36.8 },
  { month: 'Jun', beforeRate: 34.2, afterRate: 23.9, industryAverage: 36.5 },
  { month: 'Jul', beforeRate: 34.0, afterRate: 23.1, industryAverage: 36.2 },
  { month: 'Aug (Current)', beforeRate: 33.8, afterRate: 22.4, industryAverage: 36.0 }
];

export const CONVERSION_LIFT_DATA: ConversionMetricPoint[] = [
  { week: 'W1', withStaticChart: 2.3, withAiChart: 2.8, lift: 21.7 },
  { week: 'W2', withStaticChart: 2.4, withAiChart: 3.1, lift: 29.1 },
  { week: 'W3', withStaticChart: 2.2, withAiChart: 2.9, lift: 31.8 },
  { week: 'W4', withStaticChart: 2.5, withAiChart: 3.3, lift: 32.0 },
  { week: 'W5', withStaticChart: 2.3, withAiChart: 3.2, lift: 39.1 },
  { week: 'W6', withStaticChart: 2.4, withAiChart: 3.5, lift: 45.8 }
];

export const TIME_SAVINGS_BY_CATEGORY: CategoryTimeSavings[] = [
  { category: 'Dresses & Gowns', manualMinutes: 48, aiSeconds: 8.2, savingsPercentage: 99.7 },
  { category: 'Ethnic Wear & Kurtis', manualMinutes: 52, aiSeconds: 9.1, savingsPercentage: 99.7 },
  { category: 'Tops & Shirts', manualMinutes: 38, aiSeconds: 7.4, savingsPercentage: 99.6 },
  { category: 'Bottoms & Denim', manualMinutes: 44, aiSeconds: 8.5, savingsPercentage: 99.6 },
  { category: 'Outerwear & Blazers', manualMinutes: 55, aiSeconds: 9.8, savingsPercentage: 99.7 }
];

export const CATALOG_ANOMALIES_AUDIT: CatalogAnomalyStatus[] = [
  {
    id: 'anom-aud-01',
    skuCode: 'AUR-SLK-MD-01',
    garmentName: 'Aura Silk Bias-Cut Midi Dress',
    category: 'dresses',
    measurement: 'Size L Waist (+9.2%)',
    deviation: '+4.5" vs 2.0" grade step',
    flaggedDate: '2026-08-22',
    status: 'resolved',
    resolvedBy: 'AI Auto-Calibrate'
  },
  {
    id: 'anom-aud-02',
    skuCode: 'SCP-FLX-DN-03',
    garmentName: 'High-Rise Sculpt Flex Denim Jeans',
    category: 'bottoms',
    measurement: 'Size XS Hip (-12.0%)',
    deviation: 'Front crotch whisker tension',
    flaggedDate: '2026-08-23',
    status: 'overridden',
    resolvedBy: 'Seller Confirmed Compression Fit'
  },
  {
    id: 'anom-aud-03',
    skuCode: 'ZAR-ARK-KT-04',
    garmentName: 'Zari Embroidered Anarkali Kurti',
    category: 'ethnic',
    measurement: 'Size XL Bust (-7.0%)',
    deviation: 'Rigid silk ease deficit',
    flaggedDate: '2026-08-24',
    status: 'pending',
    resolvedBy: 'Under Seller Review'
  },
  {
    id: 'anom-aud-04',
    skuCode: 'EXC-WOL-BL-05',
    garmentName: 'Executive Tailored Wool Blazer',
    category: 'outerwear',
    measurement: 'Size S Shoulder (+8.0%)',
    deviation: 'Shoulder pad offset allowance',
    flaggedDate: '2026-08-24',
    status: 'resolved',
    resolvedBy: 'AI Pattern Match'
  }
];

export function getFilteredReturnMetrics(categoryFilter?: string, regionFilter?: string): ReturnMetricPoint[] {
  // Simulate slight variation based on filter for realism
  const multiplier = categoryFilter === 'ethnic' ? 1.05 : categoryFilter === 'bottoms' ? 0.95 : 1.0;
  return MONTHLY_RETURNS_DATA.map(item => ({
    ...item,
    beforeRate: Number((item.beforeRate * multiplier).toFixed(1)),
    afterRate: Number((item.afterRate * (regionFilter === 'India' ? 0.92 : 1.0)).toFixed(1))
  }));
}
