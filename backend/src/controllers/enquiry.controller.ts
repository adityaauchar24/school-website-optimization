import type { Request, Response, NextFunction } from 'express';
import { createEnquiry } from '../services/enquiry.service.js';
import { sendEnquiryNotification } from '../services/email.service.js';
import { logger } from '../lib/logger.js';

export async function submitEnquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const input = req.body;
    // Honeypot check (schema already enforces empty, belt-and-braces)
    if (input.website) {
      return res.status(200).json({ ok: true }); // silently accept, discard
    }

    const created = await createEnquiry(input, {
      ip: req.ip,
      userAgent: req.get('user-agent') ?? undefined,
    });

    // Fire-and-forget email; failure must not block the response
    sendEnquiryNotification({
      parentName: input.parentName,
      email: input.email,
      phoneLast4: input.phone.slice(-4),
      studentName: input.studentName,
      classApplying: input.classApplying,
      message: input.message ?? '',
    }).catch((err) => logger.error({ err }, 'Email notification failed'));

    return res.status(201).json({
      ok: true,
      id: created.id,
      message: 'Your enquiry has been received.',
    });
  } catch (err) {
    next(err);
  }
}