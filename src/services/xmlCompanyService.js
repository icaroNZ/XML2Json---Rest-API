import { logger } from '../utils/logger.js';

export class XmlCompanyService {
  constructor(xmlClient, transformer) {
    this.xmlClient = xmlClient;
    this.companyTransformer = transformer;
  }

  getCompany = async (id, correlationId) => {
    logger.info({ message: `Starting getCompany for ID: ${id}`, correlationId });
    const response = await this.xmlClient.fetchXml(id, correlationId);

    if(response.status === 404) {
      const err = new Error(`Company with ID ${id} not found`);
      err.status = 404;
      throw err;
    }
    if (response.status !== 200) {
      const err = new Error(`Failed to fetch XML for company ID ${id}`);
      err.status = 502;
      throw err;
    }
    if (!response.data) {
      const err = new Error(`No data returned for company ID ${id}`);
      err.status = 500;
      throw err;
    }
    try {
      const transformed = await this.companyTransformer.transform(response.data);
      return transformed;
    } catch (error) {
      logger.error({ message: `Transformation error for company ID ${id}: ${error.message}`, correlationId, error });
      error.status = 502;
      throw error;
    }
  };
}