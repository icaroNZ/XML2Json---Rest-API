import { logger } from '../utils/logger.js';

export class XmlClient {
  constructor(httpClient) {
    this.httpClient = httpClient;
  }
    
  fetchXml = async (id, correlationId) => {
    logger.info({ message: `Fetching XML for ID: ${id}`, correlationId });
    return this.httpClient.get(`/${id}.xml`, correlationId);
  };
}