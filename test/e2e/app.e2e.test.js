import { expect } from 'chai';
import sinon from 'sinon';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { CompanyController } from '../../src/controllers/companyController.js';
import { XmlCompanyService } from '../../src/services/xmlCompanyService.js';
import { CompanyTransformer } from '../../src/transformers/companyTransformer.js';
import { HealthController } from '../../src/controllers/healthController.js';

describe('E2E: API', () => {
  let app;
  let xmlClient;
  let transformer;
  let service;
  let companyController;
  let healthController;

  beforeEach(() => {
    xmlClient = { fetchXml: sinon.stub() };
    transformer = new CompanyTransformer();
    service = new XmlCompanyService(xmlClient, transformer);
    companyController = new CompanyController(service);
    healthController = new HealthController();
    app = createApp({ companyController, healthController });
  });

  it('GET /health returns 200', async () => {
    const res = await request(app).get('/v1/health');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({ status: 'ok' });
  });

  it('GET /companies/:id returns 200 for valid company', async () => {
    xmlClient.fetchXml.resolves({ status: 200, data: '<Data><id>1</id><name>Test</name><description>Test Description</description></Data>' });
    const res = await request(app).get('/v1/companies/1');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.include({ id: 1, name: 'Test', description: 'Test Description' });
  });

  it('GET /companies/:id returns 404 for missing company', async () => {
    xmlClient.fetchXml.resolves({ status: 404 });
    const res = await request(app).get('/v1/companies/999');
    expect(res.status).to.equal(404);
  });

  it('GET /companies/:id returns 502 for invalid XML', async () => {
    xmlClient.fetchXml.resolves({ status: 200, data: '<invalid></invalid>' });
    const res = await request(app).get('/v1/companies/1');
    expect(res.status).to.equal(502);
  });
});
