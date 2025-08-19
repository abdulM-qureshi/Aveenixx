// --- BEGIN: Sales module schema additions ---
// Merge these into shared/schema.ts and run your Drizzle generate/push.
// Enums
import { pgEnum } from 'drizzle-orm/pg-core';

export const fulfillmentStatusEnum = pgEnum('fulfillment_status', ['unfulfilled','partial','shipped','delivered','canceled']);
export const returnStatusEnum = pgEnum('return_status', ['requested','approved','rejected','received','refunded','completed']);

// Tables
import { pgTable, serial, integer, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  orderId: varchar('order_id', { length: 64 }).notNull(),
  method: varchar('method', { length: 24 }).notNull(),      // stripe|paypal|manual
  amountCents: integer('amount_cents').notNull(),
  currency: varchar('currency', { length: 8 }).default('USD'),
  status: varchar('status', { length: 24 }).notNull(),      // authorized|captured|refunded|failed
  providerRef: varchar('provider_ref', { length: 128 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at')
});

export const shipments = pgTable('shipments', {
  id: serial('id').primaryKey(),
  orderId: varchar('order_id', { length: 64 }).notNull(),
  carrier: varchar('carrier', { length: 64 }).notNull(),    // e.g., UPS, FedEx, Manual
  tracking: varchar('tracking', { length: 64 }),
  labelUrl: text('label_url'),
  status: varchar('status', { length: 24 }).default('shipped'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at')
});

export const returns = pgTable('returns', {
  id: serial('id').primaryKey(),
  orderId: varchar('order_id', { length: 64 }).notNull(),
  userId: varchar('user_id', { length: 64 }),
  reason: text('reason'),
  lines: text('lines'),                                     // JSON string of returned lines
  status: varchar('status', { length: 24 }).default('requested'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at')
});

export const order_notes = pgTable('order_notes', {
  id: serial('id').primaryKey(),
  orderId: varchar('order_id', { length: 64 }).notNull(),
  authorId: varchar('author_id', { length: 64 }),
  text: text('text').notNull(),
  visibility: varchar('visibility', { length: 16 }).default('internal'), // internal|public
  createdAt: timestamp('created_at').defaultNow()
});
// --- END: Sales module schema additions ---
