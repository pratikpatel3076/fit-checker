import assert from 'node:assert';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', server: { middlewareMode: true } });
after(() => vite.close());
const { getShopperRecommendation } = await vite.ssrLoadModule('/src/services/fitAssistantService.ts');

const row = (size, chest, waist, hip) => ({
  size, chestMin: chest - 1, chestMax: chest + 1, waistMin: waist - 1, waistMax: waist + 1, hipMin: hip - 1, hipMax: hip + 1
});
const chart = { fabric: { name: 'Cotton' }, calculatedRows: [row('S', 34, 27, 37), row('M', 36, 29, 39), row('L', 38, 31, 41)] };
const inch = 2.54;
const recommend = (body) => getShopperRecommendation({ heightCm: 165, weightKg: 60, fitPreference: 'regular', ...body }, chart);

test('a body far outside the chart gets low confidence and no promise', async () => {
  const far = await recommend({ heightCm: 150, weightKg: 200 });
  assert.ok(far.confidencePercent < 60, `${far.confidencePercent}%`);
  assert.doesNotMatch(far.sizeBreakdown.overallVerdict, /high-confidence|0 returns/i);
});

test('confidence falls as the fit gets worse', async () => {
  const at = async (extra) => (await recommend({ bustCm: (36 + extra) * inch, waistCm: (29 + extra) * inch, hipCm: (39 + extra) * inch })).confidencePercent;
  const [exact, near, off] = [await at(0), await at(0.5), await at(-6)];
  assert.ok(exact > near && near > off, `${exact} ${near} ${off}`);
  assert.ok(exact >= 90, `${exact}%`);
});
