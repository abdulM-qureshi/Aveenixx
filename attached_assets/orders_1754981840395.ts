import { Router } from 'express';
import { insert, all, find, getOne, update } from '../db/adapter.js';
import { uid, now } from '../lib/util.js';
import { calculateCartTotals } from '../lib/totals.js';

const r = Router();

// Create order from cart lines
r.post('/', async (req, res) => {
  const { userId='demo-user', lines=[], voucherCents=0, shippingAddress={}, billingAddress={} } = req.body || {};
  const totals = calculateCartTotals(lines, voucherCents);
  const orderId = uid('ORD');
  const order = {
    id: orderId, userId, status: 'created', paymentStatus: 'pending', fulfillmentStatus: 'unfulfilled',
    totals, voucherCents, shippingAddress, billingAddress, createdAt: now(), updatedAt: now()
  };
  await insert('orders', order);
  for (const l of lines) {
    await insert('order_items', { id: uid('ITM'), orderId, sku: l.sku, title: l.title, qty: l.qty, priceCents: l.priceCents, type: l.type||'dropship', lineTotalCents: l.qty*l.priceCents });
  }
  return res.json({ order });
});

// List orders (admin)
r.get('/', async (_req, res) => {
  const rows = await all('orders');
  rows.sort((a:any,b:any)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json({ items: rows });
});

// My orders (customer)
r.get('/me', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const rows = await find('orders', (o:any)=> o.userId === userId);
  rows.sort((a:any,b:any)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json({ items: rows });
});

// Detail
r.get('/:id', async (req, res) => {
  const id = req.params.id;
  const order = await getOne('orders', (o:any)=>o.id===id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  const items = await find('order_items', (i:any)=> i.orderId === id);
  const payments = await find('payments', (p:any)=> p.orderId === id);
  const shipments = await find('shipments', (s:any)=> s.orderId === id);
  const notes = await find('notes', (n:any)=> n.orderId === id);
  res.json({ order, items, payments, shipments, notes });
});

// Capture payment (simulate)
r.post('/:id/capture', async (req, res) => {
  const id = req.params.id;
  const order = await getOne('orders', (o:any)=>o.id===id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  await insert('payments', { id: uid('PAY'), orderId: id, amountCents: order.totals.totalCents, method: 'stripe', status: 'captured', createdAt: now() });
  await update('orders', (o:any)=>o.id===id, { status: 'processing', paymentStatus: 'captured', updatedAt: now() });
  res.json({ ok: true });
});

// Add shipment
r.post('/:id/ship', async (req, res) => {
  const id = req.params.id;
  const { carrier='Manual', tracking='' } = req.body || {};
  await insert('shipments', { id: uid('SHP'), orderId: id, carrier, tracking, createdAt: now() });
  await update('orders', (o:any)=>o.id===id, { fulfillmentStatus: 'shipped', updatedAt: now() });
  res.json({ ok: true });
});

// Complete
r.post('/:id/complete', async (req, res) => {
  const id = req.params.id;
  await update('orders', (o:any)=>o.id===id, { status: 'completed', updatedAt: now() });
  res.json({ ok: true });
});

// Refund
r.post('/:id/refund', async (req, res) => {
  const id = req.params.id;
  const { amountCents=0 } = req.body || {};
  await insert('payments', { id: uid('RFND'), orderId: id, amountCents: -Math.abs(amountCents), method:'stripe', status: 'refunded', createdAt: now() });
  res.json({ ok: true });
});

// Add internal note
r.post('/:id/notes', async (req, res) => {
  const id = req.params.id;
  const { text='' } = req.body || {};
  await insert('notes', { id: uid('NOTE'), orderId: id, text, createdAt: now() });
  res.json({ ok: true });
});

export default r;
