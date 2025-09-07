import { logger } from '../utils/logger.js';

export class CompanyController {
  constructor(service) {
    this.service = service;
  }

  getCompany = async (req, res, next) => {
    const { id } = req.params;
    const correlationId = req.correlationId;
    logger.info({ message: `Received request for company ID: ${id}`, correlationId });

    try {
      const companyData = await this.service.getCompany(id, correlationId);
      res.json({ ...companyData });
    } catch (error) {
      logger.error({ message: `Error fetching company ID: ${id}`, correlationId, error });
      next(error);
    }
  };
}