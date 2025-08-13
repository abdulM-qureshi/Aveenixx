import { Router } from 'express';
import { listOrders } from './support/orders.adapter.js';

const r = Router();

r.get('/metrics', async (_req, res) => {
  const orders = await listOrders();
  const start = new Date(); start.setDate(start.getDate() - 30);
  const w = orders.filter(o => new Date(o.createdAt) >= start);
  const totalOrders = w.length;
  const totalRevenueCents = w.reduce((a, b) => a + (b.totals?.totalCents || 0), 0);
  const avgOrderCents = totalOrders ? Math.round(totalRevenueCents/totalOrders) : 0;
  const activeCustomers = new Set(w.map(o => o.userId)).size;
  res.json({ totalRevenueCents, totalOrders, avgOrderCents, activeCustomers, conversionRate: 0 });
});

r.get('/report/daily', async (_req, res) => {
  const orders = await listOrders();
  const map: Record<string, number> = {};
  for (const o of orders) {
    const d = new Date(o.createdAt).toISOString().slice(0,10);
    map[d] = (map[d]||0) + (o.totals?.totalCents||0);
  }
  const rows = Object.entries(map).sort((a,b)=> a[0]<b[0]?-1:1).map(([date, cents])=>({ date, cents }));
  res.json({ rows });
});

export default r;
