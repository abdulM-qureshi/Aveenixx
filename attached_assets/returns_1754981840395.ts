import { Router } from 'express';
import { insert, all, update } from '../db/adapter.js';
import { uid, now } from '../lib/util.js';

const r = Router();

// Create return request
r.post('/', async (req, res) => {
  const { orderId, userId='demo-user', reason='No reason', lines=[] } = req.body || {};
  const id = uid('RMA');
  await insert('returns', { id, orderId, userId, reason, lines, status:'requested', createdAt: now() });
  res.json({ id });
});

// Admin list
r.get('/', async (_req, res) => {
  const rows = await all('returns');
  rows.sort((a:any,b:any)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json({ items: rows });
});

r.post('/:id/approve', async (req, res) => {
  const id = req.params.id;
  await update('returns', (r:any)=>r.id===id, { status:'approved' });
  res.json({ ok: true });
});

r.post('/:id/reject', async (req, res) => {
  const id = req.params.id;
  await update('returns', (r:any)=>r.id===id, { status:'rejected' });
  res.json({ ok: true });
});

r.post('/:id/complete', async (req, res) => {
  const id = req.params.id;
  await update('returns', (r:any)=>r.id===id, { status:'completed' });
  res.json({ ok: true });
});

export default r;
