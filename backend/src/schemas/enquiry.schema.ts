import { z } from 'zod';

export const enquirySchema = z.object({
  parentName: z.string().trim().min(2, 'Parent name is required').max(100),
  email: z.string().trim().toLowerCase().email('Valid email required').max(200),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,19}$/, 'Valid phone required'),
  studentName: z.string().trim().min(2, 'Student name is required').max(100),
  classApplying: z.string().trim().min(1, 'Class is required').max(50),
  message: z.string().trim().max(2000).optional().default(''),
  // Honeypot: must be empty. Bots fill it.
  website: z.string().max(0).optional().default(''),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;