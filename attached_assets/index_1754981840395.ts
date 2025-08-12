import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import orders from './routes/orders.js';
import returns from './routes/returns.js';
import sales from './routes/sales.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req,res)=>res.json({ok:true}));
app.use('/api/orders', orders);
app.use('/api/returns', returns);
app.use('/api/sales', sales);

const port = process.env.PORT || 4200;
app.listen(port, ()=> console.log(`[Sales] API on :${port}`));
