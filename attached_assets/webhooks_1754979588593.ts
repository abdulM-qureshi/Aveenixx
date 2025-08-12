import { Router } from 'express';
const r = Router();

// PayPal webhook placeholder
r.post('/paypal', async (_req, res) => {
  // TODO: validate signature, update redemption status by providerRef
  res.json({ ok: true });
});

export default r;
