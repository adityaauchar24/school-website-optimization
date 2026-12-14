import crypto from 'node:crypto';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js';

export async function subscribe(email: string, ipHash?: string) {
  const token = crypto.randomBytes(24).toString('hex');
  const doc = await NewsletterSubscriber.findOneAndUpdate(
    { email },
    { $setOnInsert: { email, token, ipHash, confirmed: false } },
    { upsert: true, new: true, select: '_id email' }
  );
  return { id: doc._id.toString(), email: doc.email };
}