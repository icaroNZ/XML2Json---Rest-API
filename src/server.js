import 'dotenv/config';
import { createApp } from './app.js';
import { logger } from './utils/logger.js';
import { HttpClient } from './clients/httpClient.js';
import { XmlClient } from './clients/xmlClient.js';
import { CompanyTransformer } from './transformers/companyTransformer.js';
import { HealthController } from './controllers/healthController.js';
import { XmlCompanyService } from './services/xmlCompanyService.js';
import { CompanyController } from './controllers/companyController.js';

const port = process.env.SERVER_PORT || 3000;
const apiBaseUrl = process.env.API_BASE_URL || 'http://localhost:3001';
const timeout = process.env.HTTP_TIMEOUT ? parseInt(process.env.HTTP_TIMEOUT) : 3000;

const healthController = new HealthController();
const httpClient = new HttpClient({ baseUrl: apiBaseUrl, timeout });
const xmlClient = new XmlClient(httpClient);
const transformer = new CompanyTransformer();
const service = new XmlCompanyService(xmlClient, transformer);
const companyController = new CompanyController(service);

const app = createApp({ healthController, companyController });

app.listen(port, () => {
  logger.info(`Server is running on http://localhost:${port}`);
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  app.close(() => {
    logger.info('Process terminated');
  });
});