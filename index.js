import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'HAMII Social API', version: '1.0.0' });
});
app.get('/api', (_req, res) => {
  res.json({ name: 'HAMII Social API', status: 'starter', message: 'API foundation is running.' });
});
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`HAMII Social API listening on http://localhost:${port}`));