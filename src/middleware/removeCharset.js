import onHeaders from 'on-headers';

// Middleware to remove charset from Content-Type header as required by the openapi specs
export function removeCharsetMiddleware(_req, res, next) {
  onHeaders(res, () => {
    const contentType = res.getHeader('Content-Type');
    if (contentType && typeof contentType === 'string' && contentType.includes('charset=utf-8')) {
      res.setHeader('Content-Type', contentType.replace(/; ?charset=utf-8/i, ''));
    }
  });
  next();
}
