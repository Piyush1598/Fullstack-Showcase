// Runs when no route matches the request — must be registered AFTER
// all your app.use('/api/...') route mounts in server.js.
export const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error); // forwards to errorHandler below
};

// Express recognizes this as an error handler specifically because it
// takes 4 arguments (err, req, res, next). It must be the LAST
// app.use() call in server.js. Any throw/next(err) anywhere in the app
// ends up here.
export const errorHandler = (err, req, res, next) => {
  // Sometimes an error slips through with status 200 (e.g. a thrown
  // error inside a handler that never explicitly set a status) —
  // default to 500 in that case instead of lying that it succeeded.
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Mongoose "CastError" happens when an id in the URL isn't a valid
  // ObjectId shape (e.g. GET /api/products/123) — treat it as a 404
  // rather than leaking a raw Mongoose error.
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  res.status(statusCode).json({
    message,
    // Only leak stack traces in development, never in production.
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};
