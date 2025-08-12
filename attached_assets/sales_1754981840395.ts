import { Router } from 'express';
import { all } from '../db/adapter.js';

const r = Router();

r.get('/metrics', async (_req, res) => {
  const orders = await all('orders');
  const start = new Date(); start.setDate(start.getDate() - 30);
  const windowRows = orders.filter((o:any)=> new Date(o.createdAt) >= start);
  const totalOrders = windowRows.length;
  const revenue = windowRows.reduce((a:number,b:any)=> a + (b.totals?.totalCents || 0), 0);
  const avgOrder = totalOrders ? Math.round(revenue / totalOrders) : 0;
  const activeCustomers = new Set(windowRows.map((o:any)=>o.userId)).size;
  // Placeholder conversion rate until visits are tracked
  res.json({ totalRevenueCents: revenue, totalOrders, avgOrderCents: avgOrder, activeCustomers, conversionRate: 0 });
});

// Simple revenue report by day
r.get('/report/daily', async (_req, res) => {
  const orders = await all('orders');
  const map: Record<string, number> = {};
  for (const o of orders) {
    const day = new Date(o.createdAt).toISOString().slice(0,10);
    map[day] = (map[day] || 0) + (o.totals?.totalCents || 0);
  }
  const rows = Object.entries(map).sort((a,b)=> a[0]<b[0]? -1 : 1).map(([date, cents])=>({ date, cents }));
  res.json({ rows });
});

export default r;
