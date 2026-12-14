import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { Enquiry } from '../models/Enquiry.js';
import { env } from '../config/env.js';
import type { EnquiryInput } from '../schemas/enquiry.schema.js';

function hashIp(ip: string | undefined): string | undefined {
  if (!ip) return undefined;
  return crypto.createHash('sha256').update(ip).digest('hex');
}

export async function createEnquiry(
  input: EnquiryInput,
  meta: { ip?: string; userAgent?: string }
) {
  const phoneHash = await bcrypt.hash(input.phone, env.HASH_SALT_ROUNDS);
  const phoneLast4 = input.phone.replace(/\D/g, '').slice(-4);

  const doc = await Enquiry.create({
    parentName: input.parentName,
    email: input.email,
    phoneHash,
    phoneLast4,
    studentName: input.studentName,
    classApplying: input.classApplying,
    message: input.message || null,
    ipHash: hashIp(meta.ip),
    userAgent: meta.userAgent?.slice(0, 300),
  });

  return { id: doc._id.toString(), createdAt: doc.createdAt };
}