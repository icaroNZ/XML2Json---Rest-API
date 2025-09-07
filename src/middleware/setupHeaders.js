export function setupHeaders(app) {
  app.disable('x-powered-by');
  app.set('etag', false);
}
