import { logger } from '../utils/logger.js';

export function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  logger.error({ message: err.message, stack: err.stack });
  res.status(status).json({ error: err.message, error_description: err.description || null });
}
