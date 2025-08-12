import { Router } from 'express';
import { insert } from '../db/adapter.js';
import { calculateReward, coolingOffDaysFor } from '../lib/rewardsPolicy.js';
import { normalizeProductType, ProductType } from '../lib/productTypes.js';

const r = Router();

function addDays(d: number): Date {
  return new Date(Date.now() + d * 24 * 3600 * 1000);
}

r.post('/', async (req, res) => {
  const { eventKey, userId, payload = {}, productType, calc = {}, promoMultiplier } = req.body || {};
  if (!eventKey || !userId) return res.status(400).json({ error: 'eventKey and userId required' });
  const pt: ProductType = normalizeProductType(productType || inferFromEvent(eventKey));
  const result = calculateReward({ productType: pt, promoMultiplier, ...calc });
  const days = coolingOffDaysFor(pt);
  const status = days > 0 ? 'pending' : 'confirmed';
  const availableAt = days > 0 ? addDays(days) : null;
  const row = {
    id: Date.now(),
    userId,
    sourceType: mapSourceTypeFromEvent(eventKey, pt),
    productType: pt,
    sourceId: (payload && (payload.orderId || payload.reference)) || '',
    amountCents: result.customerRewardCents,
    points: 0,
    status,
    availableAt: availableAt || null,
    metadata: JSON.stringify({
      eventKey, calc, promoMultiplier,
      netMarginCents: result.netMarginCents,
      applied: result.applied
    }),
    createdAt: new Date(),
  };
  await insert('rewards_ledger', row);
  return res.json({ ok: true, reward: row });
});

function inferFromEvent(eventKey: string): ProductType {
  const k = (eventKey || '').toLowerCase();
  if (k.includes('affiliate')) return 'affiliate';
  if (k.includes('multivendor')) return 'multivendor';
  if (k.includes('service')) return 'service';
  if (k.includes('digital')) return 'digital';
  if (k.includes('physical')) return 'physical';
  if (k.includes('consumable')) return 'consumable';
  if (k.includes('custom')) return 'custom';
  return 'dropship';
}

function mapSourceTypeFromEvent(eventKey: string, pt: ProductType): string {
  if (pt === 'affiliate') return 'affiliate';
  return pt;
}

export default r;
