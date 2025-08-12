import { Router } from 'express';
import { insert, all, find } from '../db/adapter.js';
import { uid } from '../lib/util.js';

const r = Router();

r.get('/me', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const rows = await all('rewards_ledger');
  const mine = rows.filter((x:any)=> x.userId === userId);
  const confirmed = mine.filter((m:any)=> m.status==='confirmed').reduce((a:number,b:any)=>a+b.amountCents,0);
  const redeemed = mine.filter((m:any)=> m.status==='redeemed').reduce((a:number,b:any)=>a+b.amountCents,0);
  const pending  = mine.filter((m:any)=> m.status==='pending').reduce((a:number,b:any)=>a+b.amountCents,0);
  res.json({ userId, confirmed, redeemed, pending, available: confirmed - redeemed, entries: mine.slice(-100) });
});

r.post('/me/vouchers', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const amountCents = Math.max(0, Math.floor(req.body.amountCents || 0));
  const ledger = await all('rewards_ledger');
  const confirmed = ledger.filter((m:any)=> m.userId===userId && m.status==='confirmed').reduce((a:number,b:any)=>a+b.amountCents,0);
  const redeemed = ledger.filter((m:any)=> m.userId===userId && m.status==='redeemed').reduce((a:number,b:any)=>a+b.amountCents,0);
  const available = confirmed - redeemed;
  if (amountCents <= 0 || amountCents > available) return res.status(400).json({ error: 'Invalid amount' });
  const code = uid('VCHR');
  await insert('vouchers', { id: Date.now(), code, userId, amountCents, status:'active', createdAt: new Date() });
  await insert('redemptions', { id: Date.now()+1, userId, type:'voucher', amountCents, feeCents:0, currency:'USD', target:'{}', status:'paid', provider:'internal', createdAt: new Date() });
  await insert('rewards_ledger', { id: Date.now()+2, userId, sourceType:'redemption', productType:'', sourceId: code, amountCents, points:0, status:'redeemed', createdAt: new Date() });
  res.json({ code, amountCents });
});

r.post('/me/redemptions', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const { type, amountCents, target } = req.body || {};
  if (!['cash','giftcard'].includes(type)) return res.status(400).json({ error: 'Invalid type' });
  const ledger = await all('rewards_ledger');
  const confirmed = ledger.filter((m:any)=> m.userId===userId && m.status==='confirmed').reduce((a:number,b:any)=>a+b.amountCents,0);
  const redeemed = ledger.filter((m:any)=> m.userId===userId && m.status==='redeemed').reduce((a:number,b:any)=>a+b.amountCents,0);
  const available = confirmed - redeemed;
  if (!amountCents || amountCents <= 0 || amountCents > available) return res.status(400).json({ error: 'Insufficient balance' });
  const feeCents = Math.ceil(amountCents * 0.02); // placeholder
  const rec = { id: Date.now(), userId, type, amountCents, feeCents, currency:'USD', target: JSON.stringify(target||{}), status:'requested', provider: type==='cash'?'paypal':'internal', createdAt: new Date() };
  await insert('redemptions', rec);
  res.json({ ok: true, redemption: rec });
});

r.get('/me/redemptions', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const rows = await find('redemptions', (r:any)=> r.userId === userId);
  res.json({ items: rows.slice(-100) });
});

export default r;
