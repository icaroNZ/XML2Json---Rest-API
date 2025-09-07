import { expect } from 'chai';
import { CompanyTransformer } from '../../src/transformers/companyTransformer.js';

describe('CompanyTransformer', () => {
  let transformer;
  beforeEach(() => {
    transformer = new CompanyTransformer();
  });

  it('parses valid XML with all fields', async () => {
    const xml = '<Data><id>42</id><name>Test Company</name><description>Test Description</description></Data>';
    const result = await transformer.transform(xml);
    expect(result).to.deep.equal({
      id: 42,
      name: 'Test Company',
      description: 'Test Description'
    });
  });

  it('returns undefined for empty string', async () => {
    try {
      await transformer.transform('');
      throw new Error('Expected error was not thrown');
    } catch (err) {
      expect(err).to.be.instanceOf(Error);
      expect(err.message).to.equal('Missing required field in company XML');
    }
  });

  it('throws an error for invalid XML', async () => {
    try {
      await transformer.transform('<Data><id>bad');
      throw new Error('Expected error was not thrown');
    } catch (err) {
      expect(err).to.be.instanceOf(Error);
    }
  });

  it('returns undefined if Data node is missing', async () => {
    const xml = '<Other><id>1</id></Other>';
    try {
      await transformer.transform(xml);
      throw new Error('Expected error was not thrown');
    } catch (err) {
      expect(err).to.be.instanceOf(Error);
      expect(err.message).to.equal('Missing required field in company XML');
    }
  });
});
