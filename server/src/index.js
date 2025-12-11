import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import metricsRouter from './routes/metrics.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/metrics', metricsRouter);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
