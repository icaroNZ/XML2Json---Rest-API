import axios from 'axios';
import { logger } from '../utils/logger.js';

export class HttpClient {
  constructor({ baseUrl, timeout = 3000 }) {
    this.client = axios.create({ 
      baseURL: baseUrl, 
      timeout: timeout,
      responseType: 'text' 
    });
  }

  get = async (path, correlationId) => {
    try {
      const response = await this.client.get(path, {
        headers: { 'X-Correlation-ID': correlationId }
      });
      return response;
    } catch (error) {
      throw error;
    }
  };
}