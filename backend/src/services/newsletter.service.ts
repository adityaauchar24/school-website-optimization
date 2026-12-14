import crypto from 'node:crypto';
import { prisma } from '../lib/prisma.js';

export async function subscribe(email: string, ipHash?: string) {
  const token = crypto.randomBytes(24).toString('hex');
  return prisma.newsletterSubscriber.upsert({
    where: { email },
    update: {},
    create: { email, token, ipHash, confirmed: false },
    select: { id: true, email: true },
  });
}