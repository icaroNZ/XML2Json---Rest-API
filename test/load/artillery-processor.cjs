function afterResponse(req, res, context, events) {
  context.vars.statusCode = res.statusCode;
  context.vars.responseBody = res.body;

  try {
    const data = JSON.parse(res.body);
    if (res.statusCode === 200) {
      context.vars.responseId = data.id;
      context.vars.responseName = data.name;

      if (context.vars.responseId !== context.vars.companyId) {
        events.emit('error', new Error(`Response ID mismatch: expected ${context.vars.companyId}, got ${context.vars.responseId}`));
      }
      if (!context.vars.responseName) {
        events.emit('error', new Error('Response name is empty or missing'));
      }
    } else {
      events.emit('error', new Error(`Expected status 200 but got ${res.statusCode}`));
    }
  } catch (err) {
    console.warn('Response is not JSON:', err.message);
  }
}

module.exports = {
  afterResponse
};
