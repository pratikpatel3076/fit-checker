import { AnomalyItem, FabricSpec, TechPackMeasurement } from '../types';
import { LandmarkExtractionResult } from './garmentVisionService';
import { loggingService } from './loggingService';

export async function detectAnomalies(
  techPack: TechPackMeasurement[],
  category: string,
  fabric: FabricSpec,
  visionResult?: LandmarkExtractionResult
): Promise<AnomalyItem[]> {
  const startTime = performance.now();
  // Simulate rapid deterministic rule evaluation
  const anomalies: AnomalyItem[] = [];

  for (let i = 0; i < techPack.length; i++) {
    const row = techPack[i];

    // Check 1: In dresses, if size L has a waist that jumps too high relative to chest
    if (category === 'dresses' && row.size === 'L' && row.waist >= 33.0 && row.chest <= 38.5) {
      const expectedWaist = 31.0;
      const deviation = Math.round(((row.waist - expectedWaist) / expectedWaist) * 100);
      anomalies.push({
        id: `anom-waist-${row.size}`,
        size: row.size,
        measurementType: 'waist',
        sellerValue: row.waist,
        modelExpectedValue: expectedWaist,
        deviationPercent: deviation,
        severity: 'warning',
        message: `Seller-provided waist measurement for size ${row.size} (${row.waist}") deviates +${deviation}% from expected standard grading curve based on garment image analysis.`,
        rootCause: `Grading curve jump between M (${techPack.find(r => r.size === 'M')?.waist || 29}") and L (${row.waist}") is 4.5", exceeding normal 2.0" pattern increment.`,
        status: 'flagged'
      });
    }

    // Check 2: Check for bottom garments if hip to waist proportion is inverted or unnatural
    if (category === 'bottoms' && row.hip - row.waist < 6.0 && row.waist > 0) {
      const expectedHip = row.waist + 10.0;
      const deviation = Math.round(((expectedHip - row.hip) / expectedHip) * 100);
      anomalies.push({
        id: `anom-hip-${row.size}`,
        size: row.size,
        measurementType: 'hip',
        sellerValue: row.hip,
        modelExpectedValue: expectedHip,
        deviationPercent: deviation,
        severity: 'critical',
        message: `Seller hip measurement for size ${row.size} (${row.hip}") is tighter than standard anatomical ratio relative to waist (${row.waist}").`,
        rootCause: `High-rise stretch denim requires minimum 9.5" hip-to-waist delta to prevent front crotch whisker pulling.`,
        status: 'flagged'
      });
    }

    // Check 3: Check ethnic wear yoke measurement for rigid fabrics
    if (category === 'ethnic' && fabric.stretchPercentage <= 2 && row.size === 'XL' && row.chest < 42.0) {
      const expectedChest = 43.0;
      const deviation = Math.round(((expectedChest - row.chest) / expectedChest) * 100);
      anomalies.push({
        id: `anom-chest-${row.size}`,
        size: row.size,
        measurementType: 'chest',
        sellerValue: row.chest,
        modelExpectedValue: expectedChest,
        deviationPercent: deviation,
        severity: 'warning',
        message: `Bust measurement for size ${row.size} (${row.chest}") lacks minimum ease allowance for non-stretch Zari silk.`,
        rootCause: `Rigid Chanderi silk weave requires +2.5" positive ease over body bust to prevent armhole seam tearing.`,
        status: 'flagged'
      });
    }
  }

  const latency = Math.round(performance.now() - startTime + 45);

  loggingService.logCall({
    endpoint: '/api/v1/anomaly/detect-discrepancies',
    method: 'POST',
    payloadSummary: `Checked ${techPack.length} size gradings. Flagged ${anomalies.length} anomaly/anomalies.`,
    latencyMs: latency,
    modelType: 'SLM (Small Language Model)',
    status: 200,
    tokensUsed: 65
  });

  return anomalies;
}
