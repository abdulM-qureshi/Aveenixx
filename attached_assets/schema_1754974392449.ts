import { pgTable, serial, integer, text, varchar, timestamp, boolean } from 'drizzle-orm/pg-core';

export const rewardsLedger = pgTable('rewards_ledger', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 64 }).notNull(),
  sourceType: varchar('source_type', { length: 24 }).notNull(), // affiliate|dropship|task|adjustment|reversal
  sourceId: varchar('source_id', { length: 128 }),
  amountCents: integer('amount_cents').notNull().default(0),   // money rewards in cents
  points: integer('points').notNull().default(0),              // optional points bucket
  status: varchar('status', { length: 16 }).notNull().default('confirmed'), // pending|confirmed|redeemed|expired
  createdAt: timestamp('created_at').defaultNow(),
});

export const vouchers = pgTable('vouchers', {
  id: serial('id').primaryKey(),
  code: varchar('code', { length: 32 }).notNull().unique(),
  userId: varchar('user_id', { length: 64 }).notNull(),
  amountCents: integer('amount_cents').notNull(),
  status: varchar('status', { length: 16 }).notNull().default('active'), // active|used|expired
  createdAt: timestamp('created_at').defaultNow(),
  usedAt: timestamp('used_at'),
});

export const giftCards = pgTable('giftcards', {
  id: serial('id').primaryKey(),
  code: varchar('code', { length: 32 }).notNull().unique(),
  initialAmountCents: integer('initial_amount_cents').notNull(),
  remainingAmountCents: integer('remaining_amount_cents').notNull(),
  status: varchar('status', { length: 16 }).notNull().default('active'),
  userId: varchar('user_id', { length: 64 }),
  expiresAt: timestamp('expires_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const tasks = pgTable('tasks', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 128 }).notNull(),
  description: text('description'),
  points: integer('points').notNull().default(0),
  amountCents: integer('amount_cents').notNull().default(0),
  verification: varchar('verification', { length: 16 }).notNull().default('event'), // event|webhook|manual
  eventKey: varchar('event_key', { length: 64 }), // e.g., USER_REGISTERED
  frequency: varchar('frequency', { length: 16 }).notNull().default('once'), // once|daily|weekly|monthly|custom
  cooldownHours: integer('cooldown_hours').notNull().default(0),
  startsAt: timestamp('starts_at'),
  endsAt: timestamp('ends_at'),
  isActive: boolean('is_active').notNull().default(true),
});

export const userTasks = pgTable('user_tasks', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 64 }).notNull(),
  taskId: integer('task_id').notNull(),
  status: varchar('status', { length: 16 }).notNull().default('eligible'), // eligible|completed|cooldown
  completedAt: timestamp('completed_at'),
  nextEligibleAt: timestamp('next_eligible_at'),
  lastEventId: varchar('last_event_id', { length: 128 }),
});

export const redemptions = pgTable('redemptions', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 64 }).notNull(),
  type: varchar('type', { length: 16 }).notNull(), // voucher|cash|giftcard
  amountCents: integer('amount_cents').notNull(),
  feeCents: integer('fee_cents').notNull().default(0),
  currency: varchar('currency', { length: 8 }).notNull().default('USD'),
  target: text('target'), // JSON
  status: varchar('status', { length: 16 }).notNull().default('requested'), // requested|approved|processing|paid|rejected|failed
  provider: varchar('provider', { length: 16 }).notNull().default('internal'),
  providerRef: varchar('provider_ref', { length: 128 }),
  createdAt: timestamp('created_at').defaultNow(),
  processedAt: timestamp('processed_at'),
});