import { Router } from 'express';
import { createReturn, listReturns, setReturnStatus } from './support/returns.adapter.js';

const r = Router();

// Customer creates return
r.post('/', async (req, res) => {
  const { orderId, userId, reason, lines=[] } = req.body || {};
  const id = await createReturn({ orderId, userId, reason, lines });
  res.json({ id });
});

// Admin list
r.get('/', async (_req, res) => {
  const items = await listReturns();
  res.json({ items });
});

r.post('/:id/approve', async (req, res) => {
  await setReturnStatus(req.params.id, 'approved');
  res.json({ ok: true });
});

r.post('/:id/reject', async (req, res) => {
  await setReturnStatus(req.params.id, 'rejected');
  res.json({ ok: true });
});

r.post('/:id/complete', async (req, res) => {
  await setReturnStatus(req.params.id, 'completed');
  res.json({ ok: true });
});

export default r;
