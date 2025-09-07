const hooks = require('hooks');

hooks.beforeEach((transaction, done) => {
  
  if (transaction.name.includes('200')) {
    transaction.request.uri = '/v1/companies/1';
    transaction.fullPath = '/v1/companies/1';
  }
  
  if (transaction.name.includes('404')) {
    console.log('Modifying 404 test to use non-existent ID');
    transaction.request.uri = '/v1/companies/404';
    transaction.fullPath = '/v1/companies/404';
  }
  
  if (transaction.name.includes('502')) {
    console.log('Modifying 502 test to use trigger ID');
    transaction.request.uri = '/v1/companies/502';
    transaction.fullPath = '/v1/companies/502';
  }
  
  if (transaction.name.includes('504')) {
    console.log('Modifying 504 test to use trigger ID');
    transaction.request.uri = '/v1/companies/504';
    transaction.fullPath = '/v1/companies/504';
  }
  
  console.log(`Modified URI: ${transaction.request.uri}`);
  done();
});