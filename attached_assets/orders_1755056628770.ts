import { Router } from 'express';

// Replace these with your Drizzle calls; keeping simple adapter signatures for clarity
import { insertOrder, listOrders, getOrderWithRelations, addPayment, addShipment, addNote, updateOrderStatus } from './support/orders.adapter.js';

const r = Router();

// Admin: list all orders
r.get('/', async (_req, res) => {
  const items = await listOrders();
  res.json({ items });
});

// Customer: my orders
r.get('/me', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const items = (await listOrders()).filter(o => o.userId === userId);
  res.json({ items });
});

// Create order
r.post('/', async (req, res) => {
  const { userId, lines, voucherCents=0, shippingAddress={}, billingAddress={} } = req.body || {};
  const order = await insertOrder({ userId, lines, voucherCents, shippingAddress, billingAddress });
  res.json({ order });
});

// Order detail (with items/payments/shipments/notes)
r.get('/:id', async (req, res) => {
  const data = await getOrderWithRelations(req.params.id);
  if (!data) return res.status(404).json({ error: 'Not found' });
  res.json(data);
});

// Capture payment
r.post('/:id/capture', async (req, res) => {
  const { method='stripe', amountCents, providerRef } = req.body || {};
  await addPayment(req.params.id, { method, amountCents, status: 'captured', providerRef });
  await updateOrderStatus(req.params.id, { paymentStatus: 'captured', status: 'processing' });
  res.json({ ok: true });
});

// Refund
r.post('/:id/refund', async (req, res) => {
  const { method='stripe', amountCents, providerRef } = req.body || {};
  await addPayment(req.params.id, { method, amountCents: -Math.abs(amountCents||0), status: 'refunded', providerRef });
  res.json({ ok: true });
});

// Ship
r.post('/:id/ship', async (req, res) => {
  const { carrier='Manual', tracking='' } = req.body || {};
  await addShipment(req.params.id, { carrier, tracking, status: 'shipped' });
  await updateOrderStatus(req.params.id, { fulfillmentStatus: 'shipped' });
  res.json({ ok: true });
});

// Complete
r.post('/:id/complete', async (req, res) => {
  await updateOrderStatus(req.params.id, { status: 'completed' });
  res.json({ ok: true });
});

// Notes
r.post('/:id/notes', async (req, res) => {
  const { authorId, text, visibility='internal' } = req.body || {};
  await addNote(req.params.id, { authorId, text, visibility });
  res.json({ ok: true });
});

export default r;
