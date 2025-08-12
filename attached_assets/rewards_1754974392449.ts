import { Router } from 'express';
import { insert, all, update, find } from '../db/adapter.js';
import { uid } from '../lib/util.js';

const r = Router();

// Get my rewards summary
r.get('/me', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const rows = await all('rewards_ledger');
  const mine = rows.filter(r => r.userId === userId);
  const confirmed = mine.filter(m => m.status === 'confirmed').reduce((a,b)=>a+b.amountCents,0);
  const redeemed = mine.filter(m => m.status === 'redeemed').reduce((a,b)=>a+b.amountCents,0);
  res.json({ userId, confirmed, redeemed, available: confirmed - redeemed, entries: mine.slice(-100) });
});

// Convert to voucher
r.post('/me/vouchers', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const amountCents = Math.max(0, Math.floor(req.body.amountCents || 0));
  const ledger = await all('rewards_ledger');
  const confirmed = ledger.filter(m => m.userId===userId && m.status==='confirmed').reduce((a,b)=>a+b.amountCents,0);
  const redeemed = ledger.filter(m => m.userId===userId && m.status==='redeemed').reduce((a,b)=>a+b.amountCents,0);
  const available = confirmed - redeemed;
  if (amountCents <= 0 || amountCents > available) {
    return res.status(400).json({ error: 'Invalid amount' });
  }
  const code = uid('VCHR').toUpperCase();
  await insert('vouchers', { id: Date.now(), code, userId, amountCents, status:'active', createdAt: new Date() });
  await insert('redemptions', { id: Date.now()+1, userId, type:'voucher', amountCents, feeCents:0, currency:'USD', target:'{}', status:'paid', provider:'internal', createdAt: new Date() });
  // Move funds: add a redeemed ledger entry
  await insert('rewards_ledger', { id: Date.now()+2, userId, sourceType:'redemption', sourceId: code, amountCents, points:0, status:'redeemed', createdAt: new Date() });
  res.json({ code, amountCents });
});

// Create redemption (cash or giftcard)
r.post('/me/redemptions', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const { type, amountCents, target } = req.body;
  if (!['cash','giftcard'].includes(type)) return res.status(400).json({ error: 'Invalid type' });

  const ledger = await all('rewards_ledger');
  const confirmed = ledger.filter(m => m.userId===userId && m.status==='confirmed').reduce((a,b)=>a+b.amountCents,0);
  const redeemed = ledger.filter(m => m.userId===userId && m.status==='redeemed').reduce((a,b)=>a+b.amountCents,0);
  const available = confirmed - redeemed;
  if (amountCents <= 0 || amountCents > available) {
    return res.status(400).json({ error: 'Insufficient balance' });
  }

  const feeCents = Math.ceil(amountCents * 0.02); // placeholder 2% fee
  const rec = { id: Date.now(), userId, type, amountCents, feeCents, currency:'USD', target: JSON.stringify(target||{}), status:'requested', provider: type==='cash'?'paypal':'internal', createdAt: new Date() };
  await insert('redemptions', rec);
  res.json({ ok: true, redemption: rec });
});

// List my redemptions
r.get('/me/redemptions', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) || 'demo-user';
  const rows = await find('redemptions', r => r.userId === userId);
  res.json({ items: rows.slice(-100) });
});

export default r;