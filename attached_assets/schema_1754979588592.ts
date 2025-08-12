import { pgTable, serial, integer, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const rewardsLedger = pgTable('rewards_ledger', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 64 }).notNull(),
  sourceType: varchar('source_type', { length: 24 }).notNull(), // affiliate|dropship|service|...
  productType: varchar('product_type', { length: 24 }),
  sourceId: varchar('source_id', { length: 128 }),
  amountCents: integer('amount_cents').notNull().default(0),
  points: integer('points').notNull().default(0),
  status: varchar('status', { length: 16 }).notNull().default('pending'), // pending|confirmed|redeemed|expired
  availableAt: timestamp('available_at'),
  metadata: text('metadata'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const vouchers = pgTable('vouchers', {
  id: serial('id').primaryKey(),
  code: varchar('code', { length: 32 }).notNull().unique(),
  userId: varchar('user_id', { length: 64 }).notNull(),
  amountCents: integer('amount_cents').notNull(),
  status: varchar('status', { length: 16 }).notNull().default('active'),
  createdAt: timestamp('created_at').defaultNow(),
  usedAt: timestamp('used_at'),
});

export const redemptions = pgTable('redemptions', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 64 }).notNull(),
  type: varchar('type', { length: 16 }).notNull(), // voucher|cash|giftcard
  amountCents: integer('amount_cents').notNull(),
  feeCents: integer('fee_cents').notNull().default(0),
  currency: varchar('currency', { length: 8 }).notNull().default('USD'),
  target: text('target'), // JSON
  status: varchar('status', { length: 16 }).notNull().default('requested'),
  provider: varchar('provider', { length: 16 }).notNull().default('internal'),
  providerRef: varchar('provider_ref', { length: 128 }),
  createdAt: timestamp('created_at').defaultNow(),
  processedAt: timestamp('processed_at'),
});
