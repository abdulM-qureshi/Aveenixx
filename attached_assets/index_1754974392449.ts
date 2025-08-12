import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import rewardsRoutes from './routes/rewards.js';
import adminRoutes from './routes/admin.js';
import eventsRoutes from './routes/events.js';
import webhooksRoutes from './routes/webhooks.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health
app.get('/health', (_req, res) => res.json({ ok: true }));

// Routes
app.use('/api/rewards', rewardsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/webhooks', webhooksRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`[Rewards] API running on :${port}`));