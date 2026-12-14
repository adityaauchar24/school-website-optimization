import { Router } from 'express';
import { submitEnquiry } from '../controllers/enquiry.controller.js';
import { validateBody } from '../middleware/validate.js';
import { enquiryLimiter } from '../middleware/rateLimit.js';
import { enquirySchema } from '../schemas/enquiry.schema.js';

const router = Router();

router.post('/', enquiryLimiter, validateBody(enquirySchema), submitEnquiry);

export default router;