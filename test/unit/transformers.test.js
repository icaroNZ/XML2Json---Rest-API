import { expect } from 'chai';
import { CompanyTransformer } from '../../src/transformers/companyTransformer.js';

describe('toCompanyJson', () => {
  let transformer;

  beforeEach(() => {
    transformer = new CompanyTransformer();
  });

  it('parses basic XML', async () => {
    const xml = '<Data><id>2</id><name>name</name><description>description</description></Data>';
    const r = await transformer.transform(xml);
    expect(r).to.deep.equal({ id: 2, name: 'name', description: 'description' });
  });

  it('handles invalid content', async () => {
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
      await transformer.transform('<Data><id>bad </Data>');
      throw new Error('Expected error was not thrown');
    } catch (err) {
      expect(err).to.be.instanceOf(Error);
    }
  });

  it('throws an error if id field is missing', async () => {
    const xml = '<Data><n>No ID</n></Data>';
    try {
      await transformer.transform(xml);
      throw new Error('Expected error was not thrown');
    } catch (err) {
      expect(err.message).to.equal('Missing required field in company XML');
    }
  });
});