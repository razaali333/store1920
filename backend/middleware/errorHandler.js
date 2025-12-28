/**
 * Global error handler middleware
 * Catches all errors and sends consistent error response
 */
function errorHandler(err, req, res, next) {
  console.error('Error:', err.message);

  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
}

/**
 * 404 Not Found handler
 */
function notFound(req, res, next) {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

module.exports = { errorHandler, notFound };
