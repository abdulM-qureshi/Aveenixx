import { Router } from 'express';
import { insert, all } from '../db/adapter.js';

const r = Router();

// Generic event intake (e.g., USER_REGISTERED, ORDER_PAID_DROPSHIP, etc.)
r.post('/', async (req, res) => {
  const { eventKey, userId='demo-user', payload={}, amountCents=0 } = req.body;
  if (!eventKey) return res.status(400).json({ error: 'eventKey required' });

  // For demo: simple rules
  if (eventKey === 'USER_REGISTERED') {
    await insert('rewards_ledger', { id: Date.now(), userId, sourceType:'task', sourceId:eventKey, amountCents:100, points:1, status:'confirmed', createdAt:new Date() });
  }
  if (eventKey === 'ORDER_PAID_DROPSHIP' && amountCents>0) {
    const reward = Math.floor(amountCents / 5);
    await insert('rewards_ledger', { id: Date.now()+1, userId, sourceType:'dropship', sourceId: payload.orderId || '', amountCents: reward, points:0, status:'confirmed', createdAt:new Date() });
  }
  if (eventKey === 'ORDER_CONFIRMED_AFFILIATE' && amountCents>0) {
    const reward = Math.floor(amountCents / 5);
    await insert('rewards_ledger', { id: Date.now()+2, userId, sourceType:'affiliate', sourceId: payload.orderId || '', amountCents: reward, points:0, status:'confirmed', createdAt:new Date() });
  }

  res.json({ ok: true });
});

export default r;