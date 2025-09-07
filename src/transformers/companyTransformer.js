import { parseStringPromise } from 'xml2js';
import { logger } from '../utils/logger.js';

export class CompanyTransformer {
  transform = async (xml) => {
    try {
      const parsed = await parseStringPromise(xml, { explicitArray: false, trim: true });
      const company = parsed && parsed.Data ? parsed.Data : null;
      if (!company || company.id === undefined || company.name === undefined || company.description === undefined) {
        throw new Error('Missing required field in company XML');
      }
      return {
        id: parseInt(company.id, 10),
        name: company.name,
        description: company.description
      };
      
    } catch (err) {
      logger.error({ message: `XML parsing error: ${err.message}` });
      throw err;
    }
    return undefined;
  };
}