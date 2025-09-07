import { expect } from 'chai';
import sinon from 'sinon';
import { validateId } from '../../src/middleware/validation.js';

describe('validateId middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = { params: {} };
    res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub().returnsThis()
    };
    next = sinon.stub();
  });

  it('calls next() for valid numeric id', () => {
    req.params.id = '123';
    validateId(req, res, next);
    expect(next.calledOnce).to.be.true;
    expect(res.status.called).to.be.false;
  });

  it('returns 400 if id is missing', () => {
    validateId(req, res, next);
    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({ message: 'ID parameter is required' })).to.be.true;
    expect(next.called).to.be.false;
  });

  it('returns 400 if id is not numeric', () => {
    req.params.id = 'abc';
    validateId(req, res, next);
    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({ message: 'ID must be a number' })).to.be.true;
    expect(next.called).to.be.false;
  });

  it('returns 400 if id is empty string', () => {
    req.params.id = '';
    validateId(req, res, next);
    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({ message: 'ID parameter is required' })).to.be.true;
    expect(next.called).to.be.false;
  });

  it('returns 400 if id is zero', () => {
    req.params.id = '0';
    validateId(req, res, next);
    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({ message: 'ID must be a positive number greater than zero' })).to.be.true;
    expect(next.called).to.be.false;
  });

  it('returns 400 if id is negative', () => {
    req.params.id = '-5';
    validateId(req, res, next);
    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({ message: 'ID must be a number' })).to.be.true;
    expect(next.called).to.be.false;
  });
});
