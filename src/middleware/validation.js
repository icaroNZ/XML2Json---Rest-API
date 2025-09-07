
export function validateId (req, res, next) {
  const { id } = req.params;

  if (!id) {
    return sendIdError(res, 'ID parameter is required');
  }

  if (!/^\d+$/.test(id)) {
    return sendIdError(res, 'ID must be a number');
  }

  if (parseInt(id, 10) <= 0) {
    return sendIdError(res, 'ID must be a positive number greater than zero');
  }

  next();
}

function sendIdError(res, message) {
  return res.status(400).json({
    success: false,
    error: 'Bad Request',
    message
  });
}