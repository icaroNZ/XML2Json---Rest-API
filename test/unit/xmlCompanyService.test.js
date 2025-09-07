import { expect } from 'chai';
import sinon from 'sinon';
import { XmlCompanyService } from '../../src/services/xmlCompanyService.js';

describe('XmlCompanyService', () => {
  let xmlClient;
  let transformer;
  let service;

  beforeEach(() => {
    xmlClient = { fetchXml: sinon.stub() };
    transformer = { transform: sinon.stub() };
    service = new XmlCompanyService(xmlClient, transformer);
  });

  it('returns transformed company for valid XML', async () => {
    xmlClient.fetchXml.resolves({ status: 200, data: '<xml/>' });
    transformer.transform.resolves({ id: 1, name: 'Test', description: 'A test company' });
    const result = await service.getCompany('1', 'corr-1');
    expect(result).to.deep.equal({ id: 1, name: 'Test', description: 'A test company' });
  });

  it('throws 404 if xmlClient returns 404', async () => {
    xmlClient.fetchXml.resolves({ status: 404 });
    try {
      await service.getCompany('999', 'corr-2');
      throw new Error('Should have thrown');
    } catch (err) {
      expect(err.status).to.equal(404);
    }
  });

  it('throws 502 if xmlClient returns non-200 or missing data', async () => {
    xmlClient.fetchXml.resolves({ status: 502, data: '<xml/>' });
    try {
      await service.getCompany('1', 'corr-3');
      throw new Error('Should have thrown');
    } catch (err) {
      expect(err.status).to.equal(502);
    }
    xmlClient.fetchXml.resolves({ status: 200 });
    try {
      await service.getCompany('1', 'corr-4');
      throw new Error('Should have thrown');
    } catch (err) {
      expect(err.status).to.equal(500);
    }
  });

  it('throws 502 if transformer throws (invalid XML)', async () => {
    xmlClient.fetchXml.resolves({ status: 200, data: '<bad/>' });
    transformer.transform.rejects(new Error('Invalid XML'));
    try {
      await service.getCompany('1', 'corr-5');
      throw new Error('Should have thrown');
    } catch (err) {
      expect(err.status).to.equal(502);
    }
  });
});
