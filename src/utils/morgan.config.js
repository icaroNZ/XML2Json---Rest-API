import morgan from 'morgan';

export function createMorganMiddleware(logger) {
  const morganStream = {
    write: (message) => {
      const statusMatch = message.match(/\s(\d{3})\s/);
      const statusCode = statusMatch ? parseInt(statusMatch[1]) : 200;
      
      let logLevel = 'info';
      if (statusCode >= 400 && statusCode < 500) {
        logLevel = 'warn';
      } else if (statusCode >= 500) {
        logLevel = 'error';
      }
      
      logger[logLevel]({
        type: 'http_request',
        message: message.trim()
      });
    }
  };

  const readableFormat = (tokens, req, res) => {
    const method = tokens.method(req, res);
    const url = tokens.url(req, res);
    const status = tokens.status(req, res);
    const contentLength = tokens.res(req, res, 'content-length') || '0';
    const responseTime = tokens['response-time'](req, res);
    const userAgent = tokens['user-agent'](req, res) || 'Unknown';
    const remoteAddr = tokens['remote-addr'](req, res);

    const statusCode = parseInt(status);
    let statusDescription = '';
    if (statusCode >= 200 && statusCode < 300) statusDescription = 'SUCCESS';
    else if (statusCode >= 300 && statusCode < 400) statusDescription = 'REDIRECT';
    else if (statusCode >= 400 && statusCode < 500) statusDescription = 'CLIENT_ERROR';
    else if (statusCode >= 500) statusDescription = 'SERVER_ERROR';

    return `HTTP ${method} ${url} → ${status} ${statusDescription} | ${responseTime}ms | ${contentLength} bytes | Client: ${remoteAddr} | ${userAgent}`;
  };
  
  return morgan(readableFormat, {
    stream: morganStream,
    skip: (req) => req.url === '/health'
  });
}