
import express from 'express';
import { companyRoutes } from './routes/companyRoutes.js';
import { logger } from './utils/logger.js';
import { createMorganMiddleware } from './utils/morgan.config.js';
import { correlationMiddleware } from './middleware/correlation.js';
import { removeCharsetMiddleware } from './middleware/removeCharset.js';
import { healthRoutes } from './routes/healthRoutes.js';
import { notFoundMiddleware } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { setupHeaders } from './middleware/setupHeaders.js';

export function createApp({ healthController, companyController } = {}) {
  
  const app = express();

  setupHeaders(app);

  app.use(removeCharsetMiddleware);
  app.use(correlationMiddleware);
  app.use(createMorganMiddleware(logger));

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use('/', healthRoutes(healthController));
  app.use('/', companyRoutes(companyController));

  app.use(notFoundMiddleware);
  app.use(errorHandler);

  return app;
}