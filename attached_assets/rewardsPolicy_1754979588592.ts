import { ProductType } from "./productTypes.js";

export type RewardInput = {
  productType: ProductType;
  marginCents?: number;
  salePriceCents?: number;
  costCents?: number;
  paymentFeeCents?: number;
  shippingSubsidyCents?: number;
  commissionCents?: number;
  promoMultiplier?: number;
};

export type RewardOutput = {
  netMarginCents: number;
  customerRewardCents: number;
  applied: {
    tierPercent: number;
    minApplied: boolean;
    maxApplied: boolean;
    promoMultiplier: number;
    operatingBufferCents: number;
  };
};

type Tier = { min: number; max: number | null; percent: number };

const OPERATING_BUFFER_CENTS = parseInt(process.env.REWARDS_OPERATING_BUFFER_CENTS || "100", 10);
const MIN_REWARD_PER_ORDER_CENTS = parseInt(process.env.REWARDS_MIN_PER_ORDER_CENTS || "25", 10);
const MAX_REWARD_PER_ORDER_CENTS = parseInt(process.env.REWARDS_MAX_PER_ORDER_CENTS || "1000", 10);

const DEFAULT_TIERS: Tier[] = [
  { min: 25,   max: 500,   percent: 15 },
  { min: 501,  max: 1500,  percent: 20 },
  { min: 1501, max: 3000,  percent: 25 },
  { min: 3001, max: null,  percent: 15 },
];

export function coolingOffDaysFor(pt: ProductType): number {
  const map: Record<ProductType, number> = {
    affiliate: parseInt(process.env.REWARDS_COOLDOWN_DAYS_AFFILIATE || "30", 10),
    dropship:  parseInt(process.env.REWARDS_COOLDOWN_DAYS_DROPSHIP  || "7", 10),
    physical:  parseInt(process.env.REWARDS_COOLDOWN_DAYS_PHYSICAL  || "7", 10),
    consumable:parseInt(process.env.REWARDS_COOLDOWN_DAYS_CONSUMABLE|| "7", 10),
    service:   parseInt(process.env.REWARDS_COOLDOWN_DAYS_SERVICE   || "7", 10),
    digital:   parseInt(process.env.REWARDS_COOLDOWN_DAYS_DIGITAL   || "0", 10),
    custom:    parseInt(process.env.REWARDS_COOLDOWN_DAYS_CUSTOM    || "7", 10),
    multivendor:parseInt(process.env.REWARDS_COOLDOWN_DAYS_MULTIVENDOR|| "7", 10),
  };
  return map[pt];
}

function deriveNetMarginCents(input: RewardInput): number {
  if (typeof input.marginCents === "number") return Math.max(0, Math.floor(input.marginCents));
  const pt = input.productType;
  if (pt === "affiliate") {
    const c = input.commissionCents ?? 0;
    return Math.max(0, Math.floor(c));
  }
  const sale = input.salePriceCents ?? 0;
  const cost = input.costCents ?? 0;
  const fee  = input.paymentFeeCents ?? 0;
  const sub  = input.shippingSubsidyCents ?? 0;
  const net = sale - cost - fee - sub;
  return Math.max(0, Math.floor(net));
}

function pickTier(netAfterBuffer: number): number {
  for (const t of DEFAULT_TIERS) {
    const withinLower = netAfterBuffer >= t.min;
    const withinUpper = t.max === null ? true : netAfterBuffer <= t.max;
    if (withinLower && withinUpper) return t.percent;
  }
  return 10;
}

export function calculateReward(input: RewardInput): RewardOutput {
  const netMargin = deriveNetMarginCents(input);
  const marginAfterBuffer = Math.max(0, netMargin - OPERATING_BUFFER_CENTS);
  const pct = pickTier(marginAfterBuffer);
  let raw = Math.floor((marginAfterBuffer * pct) / 100);
  const promo = Math.max(0, input.promoMultiplier ?? 1);
  raw = Math.floor(raw * promo);
  const minApplied = raw < MIN_REWARD_PER_ORDER_CENTS;
  const maxApplied = raw > MAX_REWARD_PER_ORDER_CENTS;
  let reward = raw;
  if (minApplied) reward = MIN_REWARD_PER_ORDER_CENTS;
  if (maxApplied) reward = MAX_REWARD_PER_ORDER_CENTS;
  reward = Math.min(reward, marginAfterBuffer);
  return {
    netMarginCents: netMargin,
    customerRewardCents: reward,
    applied: {
      tierPercent: pct,
      minApplied,
      maxApplied,
      promoMultiplier: promo,
      operatingBufferCents: OPERATING_BUFFER_CENTS,
    },
  };
}
