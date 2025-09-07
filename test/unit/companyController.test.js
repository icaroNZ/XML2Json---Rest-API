import { expect } from 'chai';
import sinon from 'sinon';
import { CompanyController } from '../../src/controllers/companyController.js';

describe('CompanyController', () => {
  let service;
  let controller;
  let req;
  let res;
  let next;

  beforeEach(() => {
    service = { getCompany: sinon.stub() };
    controller = new CompanyController(service);
    req = { params: { id: '1' }, correlationId: 'corr-1' };
    res = { json: sinon.spy(), status: sinon.stub().returnsThis() };
    next = sinon.spy();
  });

  it('returns company JSON for valid company', async () => {
    const company = { id: 1, name: 'Test', source: 'xml-api' };
    service.getCompany.resolves(company);
    await controller.getCompany(req, res, next);
    expect(res.json.calledWith(company)).to.be.true;
    expect(next.notCalled).to.be.true;
  });

  it('calls next with error if service throws', async () => {
    const error = new Error('Not found');
    error.status = 404;
    service.getCompany.rejects(error);
    await controller.getCompany(req, res, next);
    expect(next.calledOnce).to.be.true;
    expect(next.firstCall.args[0]).to.equal(error);
    expect(res.json.notCalled).to.be.true;
  });
});
