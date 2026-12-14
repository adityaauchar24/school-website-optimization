import { Router } from 'express';
import { subscribeNewsletter } from '../controllers/newsletter.controller.js';
import { validateBody } from '../middleware/validate.js';
import { newsletterLimiter } from '../middleware/rateLimit.js';
import { newsletterSchema } from '../schemas/newsletter.schema.js';

const router = Router();

router.post('/', newsletterLimiter, validateBody(newsletterSchema), subscribeNewsletter);

export default router;