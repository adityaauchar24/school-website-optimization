import type { Request, Response, NextFunction } from 'express';
import { logger } from '../lib/logger.js';
import { isProd } from '../config/env.js';

export function notFound(_req: Request, res: Response) {
  res.status(404).json({ error: 'Not found' });
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  logger.error({ err }, 'Unhandled error');
  const message = isProd
    ? 'Internal server error'
    : err instanceof Error
      ? err.message
      : 'Unknown error';
  res.status(500).json({ error: message });
}