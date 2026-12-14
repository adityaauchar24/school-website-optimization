import express from 'express';
import compression from 'compression';
import { applySecurity } from './middleware/security.js';
import { generalLimiter } from './middleware/rateLimit.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import enquiryRoutes from './routes/enquiry.routes.js';
import newsletterRoutes from './routes/newsletter.routes.js';
import healthRoutes from './routes/health.routes.js';

export function createApp() {
  const app = express();

  applySecurity(app);
  app.use(compression());
  app.use(express.json({ limit: '32kb' }));
  app.use(generalLimiter);

  app.use('/api/health', healthRoutes);
  app.use('/api/enquiries', enquiryRoutes);
  app.use('/api/newsletter', newsletterRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}