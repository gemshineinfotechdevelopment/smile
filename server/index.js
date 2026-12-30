import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { connectDB } from './config/db.js';
import adminRoutes from './routes/adminRoutes.js';
import conditionRoutes from './routes/conditionRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import programRoutes from './routes/programRoutes.js';
import settingRoutes from './routes/settingRoutes.js';
import therapyRoutes from './routes/therapyRoutes.js';

const app = express();
const PORT = process.env.PORT;
const CLIENT_URL = process.env.CLIENT_URL;

if (!PORT || !CLIENT_URL) {
  console.error('Missing PORT or CLIENT_URL in server/.env.');
  process.exit(1);
}

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

app.get('/', (_req, res) => {
  res.json({ message: 'Smile Wellness Center API server is running' });
});

app.use('/api', healthRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/conditions', conditionRoutes);
app.use('/api/programs', programRoutes);
app.use('/api/therapies', therapyRoutes);
app.use('/api/settings', settingRoutes);

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
