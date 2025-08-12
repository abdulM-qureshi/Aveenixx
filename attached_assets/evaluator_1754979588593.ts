import { all, update } from '../db/adapter.js';

const TICK_MS = 30 * 1000;

async function tick() {
  const now = Date.now();
  const rows = await all('rewards_ledger');
  for (const row of rows) {
    if (row.status === 'pending' && row.availableAt) {
      const ts = new Date(row.availableAt).getTime();
      if (ts <= now) {
        await update('rewards_ledger', (r)=> r.id === row.id, { status: 'confirmed' });
      }
    }
  }
}

console.log('[Rewards] Evaluator worker running...');
setInterval(tick, TICK_MS);
