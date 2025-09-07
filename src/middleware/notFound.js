export function notFoundMiddleware(req, res) {
  res.status(404).json({ error: '', error_description: '' });
}
