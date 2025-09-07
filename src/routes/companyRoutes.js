import { Router } from 'express';
import { validateId } from '../middleware/validation.js';

export function companyRoutes(controller) {
  const router = Router();
  router.get('/v1/companies/:id', validateId, controller.getCompany);
  return router;
}