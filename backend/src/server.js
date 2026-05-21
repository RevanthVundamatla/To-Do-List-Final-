import dotenv from 'dotenv';
dotenv.config();

import dns from 'dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import passport from 'passport';

import { connectDB } from './config/db.js';
import './config/redis.js';

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
  })
);

app.get('/', (_req, res) => {
  res.send('Todo Premium API running');
});

const authRoutes = (await import('./routes/authRoutes.js')).default;
const todoRoutes = (await import('./routes/todoRoutes.js')).default;
const paymentRoutes = (await import('./routes/paymentRoutes.js')).default;

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);
app.use('/api/payments', paymentRoutes);

connectDB()
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });