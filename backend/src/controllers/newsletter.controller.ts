import type { Request, Response, NextFunction } from 'express';
import { subscribe } from '../services/newsletter.service.js';

export async function subscribeNewsletter(req: Request, res: Response, next: NextFunction) {
  try {
    if (req.body.website) return res.status(200).json({ ok: true });
    const result = await subscribe(req.body.email);
    return res.status(201).json({ ok: true, id: result.id });
  } catch (err) {
    next(err);
  }
}