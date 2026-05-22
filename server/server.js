import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import { verifyToken } from './middleware/auth.js';
import { ensureAdminUser } from './controllers/authController.js';
import authRoutes from './routes/authRoutes.js';
import clientRoutes from './routes/clientRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import coldCallRoutes from './routes/coldCallRoutes.js';
import financeRoutes from './routes/financeRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/clients', verifyToken, clientRoutes);
app.use('/api/projects', verifyToken, projectRoutes);
app.use('/api/coldcalls', verifyToken, coldCallRoutes);
app.use('/api/finance', verifyToken, financeRoutes);
app.use('/api/dashboard', verifyToken, dashboardRoutes);

const start = async () => {
  await connectDB();
  await ensureAdminUser();
  app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));
};

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
