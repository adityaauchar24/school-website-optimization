import { z } from 'zod';

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  website: z.string().max(0).optional().default(''),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;