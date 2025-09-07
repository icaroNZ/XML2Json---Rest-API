import { v4 as uuidv4 } from 'uuid';

export function correlationMiddleware(req, _res, next) {
  const correlationId = req.headers['x-correlation-id'] || uuidv4();
  req.correlationId = correlationId;

  next();
}