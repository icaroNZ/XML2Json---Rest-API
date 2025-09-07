import { expect } from 'chai';
import sinon from 'sinon';
import { HealthController } from '../../src/controllers/healthController.js';

describe('HealthController', () => {
  let controller;
  let req;
  let res;

  beforeEach(() => {
    controller = new HealthController();
    req = {};
    res = {
      status: sinon.stub().returnsThis(),
      json: sinon.spy()
    };
  });

  it('should return 200 and status ok', () => {
    controller.getHealth(req, res);
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith({ status: 'ok' })).to.be.true;
  });
});
