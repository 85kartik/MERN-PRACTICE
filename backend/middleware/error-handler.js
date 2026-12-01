const { MongoServerError } = require('mongodb');

function handleError(error, _req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof MongoServerError && error.code === 11000) {
    const message = 'That email is already in the directory.';
    return res.status(409).json({ message, errors: { email: message } });
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Send valid JSON.' });
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ message: 'Request body is too large.' });
  }

  console.error(error.name);
  res.status(500).json({ message: 'The directory could not complete the request.' });
}

module.exports = { handleError };
