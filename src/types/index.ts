export type Region = 'US' | 'UK' | 'EU' | 'India' | 'Asia';
export type Unit = 'inches' | 'cm';
export type GarmentCategory = 'dresses' | 'tops' | 'bottoms' | 'ethnic' | 'outerwear';
export type FitPreference = 'snug' | 'regular' | 'loose';
export type BodyShape = 'hourglass' | 'rectangle' | 'pear' | 'athletic' | 'apple';

export interface FabricSpec {
  id: string;
  name: string;
  composition: string;
  stretchPercentage: number;
  recoveryPercentage: number;
  stretchType: 'none' | 'low' | 'medium' | 'high' | 'ultra';
  easeAllowance: number; // in inches
  description: string;
}

export interface TechPackMeasurement {
  size: string;
  chest: number; // inches
  waist: number; // inches
  hip: number; // inches
  length: number; // inches
  shoulder?: number;
  inseam?: number;
  sleeve?: number;
}

export interface AnomalyItem {
  id: string;
  size: string;
  measurementType: 'chest' | 'waist' | 'hip' | 'length' | 'shoulder';
  sellerValue: number;
  modelExpectedValue: number;
  deviationPercent: number;
  severity: 'warning' | 'critical' | 'info';
  message: string;
  rootCause: string;
  status: 'flagged' | 'accepted_override' | 'auto_corrected' | 'reviewed';
}

export interface SizeRationale {
  size: string;
  chestRationale: string;
  waistRationale: string;
  hipRationale: string;
  summary: string;
  bayesianFactor: {
    historicalExchangeRate: number; // e.g. 18% exchanged
    runsSmallScore: number; // e.g. 0.24
    runsLargeScore: number; // e.g. 0.05
    sampleSize: number; // e.g. 340
  };
  fabricFactor: {
    stretchAllowanceInches: number;
    recoveryScore: number;
  };
}

export interface CalculatedSizeRow {
  size: string;
  usSize: string;
  ukSize: string;
  euSize: string;
  indiaSize: string;
  asiaSize: string;
  chestMin: number;
  chestMax: number;
  waistMin: number;
  waistMax: number;
  hipMin: number;
  hipMax: number;
  length: number;
  confidenceScore: number; // 0 - 100
  confidenceBreakdown: {
    historicalReturns: number; // 0 - 100
    visionExtraction: number; // 0 - 100
    fabricCompleteness: number; // 0 - 100
  };
  rationale: SizeRationale;
}

export interface SizeChart {
  id: string;
  skuId: string;
  title: string;
  category: GarmentCategory;
  fabric: FabricSpec;
  baseUnit: Unit;
  calculatedRows: CalculatedSizeRow[];
  anomalies: AnomalyItem[];
  generationTimeSeconds: number;
  generatedAt: string;
  confidenceOverall: number;
  version: string;
}

export interface GarmentSKU {
  id: string;
  name: string;
  category: GarmentCategory;
  skuCode: string;
  imageUrl: string;
  price: number;
  currency: string;
  fabricId: string;
  description: string;
  targetRegions: Region[];
  techPack: TechPackMeasurement[];
  chartId?: string;
  createdAt: string;
  status: 'ready' | 'processing' | 'draft';
}

export interface ShopperProfile {
  heightCm: number;
  weightKg: number;
  knownBrand?: string;
  knownSize?: string;
  fitPreference: FitPreference;
  bodyShape?: BodyShape;
  bustCm?: number;
  waistCm?: number;
  hipCm?: number;
}

export interface ShopperRecommendation {
  recommendedSize: string;
  confidencePercent: number;
  primaryRationale: string;
  latencyMs: number;
  alternativeSizes: {
    size: string;
    tradeOff: string;
    fitScore: number;
  }[];
  sizeBreakdown: {
    chestMatch: string;
    waistMatch: string;
    hipMatch: string;
    overallVerdict: string;
  };
  cached: boolean;
}

export interface ApiLogItem {
  id: string;
  timestamp: string;
  endpoint: string;
  method: 'POST' | 'GET';
  payloadSummary: string;
  latencyMs: number;
  modelType: 'SLM (Small Language Model)' | 'LLM (Large Reasoning Model)' | 'Deterministic CV';
  status: 200 | 400 | 500;
  tokensUsed?: number;
}

export interface PrivacyLedger {
  rawImagesStored: 0;
  embeddingsProcessed: number;
  recordsAnonymized: number;
  gdprCompliant: boolean;
  lastAudited: string;
}

export interface DataSourceItem {
  id: string;
  name: string;
  type: string;
  rowCount: number;
  status: 'connected' | 'syncing' | 'offline';
  description: string;
  lastSync: string;
  privacyLevel: string;
}

export interface ReturnMetricPoint {
  month: string;
  beforeRate: number; // percentage
  afterRate: number; // percentage
  industryAverage: number;
}

export interface ConversionMetricPoint {
  week: string;
  withStaticChart: number; // percentage
  withAiChart: number; // percentage
  lift: number;
}

export interface CategoryTimeSavings {
  category: string;
  manualMinutes: number;
  aiSeconds: number;
  savingsPercentage: number;
}
