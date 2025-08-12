import { Router } from 'express';
import { all, update } from '../db/adapter.js';
import { stringify } from 'csv-stringify/sync';

const r = Router();

r.get('/rewards/summary', async (_req, res) => {
  const ledger = await all('rewards_ledger');
  const total = ledger.reduce((a:number,b:any)=>a+b.amountCents,0);
  const confirmed = ledger.filter((x:any)=>x.status==='confirmed').reduce((a:number,b:any)=>a+b.amountCents,0);
  const redeemed = ledger.filter((x:any)=>x.status==='redeemed').reduce((a:number,b:any)=>a+b.amountCents,0);
  res.json({ total, confirmed, redeemed, outstanding: confirmed - redeemed });
});

r.get('/redemptions', async (_req, res) => {
  const items = await all('redemptions');
  items.sort((a:any,b:any)=>b.id - a.id);
  res.json({ items });
});

r.post('/redemptions/:id/approve', async (req, res) => {
  const id = Number(req.params.id);
  await update('redemptions', (r:any)=> r.id === id, { status: 'approved' });
  res.json({ ok: true });
});

r.post('/redemptions/:id/reject', async (req, res) => {
  const id = Number(req.params.id);
  await update('redemptions', (r:any)=> r.id === id, { status: 'rejected' });
  res.json({ ok: true });
});

r.post('/redemptions/:id/mark-paid', async (req, res) => {
  const id = Number(req.params.id);
  const providerRef = (req.body && req.body.providerRef) || ('manual-'+Date.now());
  await update('redemptions', (r:any)=> r.id === id, { status: 'paid', providerRef, processedAt: new Date() });
  res.json({ ok: true });
});

r.get('/rewards/export.csv', async (_req, res) => {
  const ledger = await all('rewards_ledger');
  const csv = stringify(ledger, { header: true });
  res.header('Content-Type', 'text/csv');
  res.attachment('rewards-ledger.csv');
  res.send(csv);
});

export default r;
