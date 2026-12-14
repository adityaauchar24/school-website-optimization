import { Router } from 'express';
import mongoose from 'mongoose';

const router = Router();

router.get('/', async (_req, res) => {
  const state = mongoose.connection.readyState;
  if (state === 1) {
    res.json({ status: 'ok', db: 'up', time: new Date().toISOString() });
  } else {
    res.status(503).json({ status: 'degraded', db: 'down', state });
  }
});

export default router;