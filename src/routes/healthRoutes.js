import { Router } from 'express';

export function healthRoutes(controller) {
  const router = Router();
  router.get('/v1/health', controller.getHealth);
  return router;
}
