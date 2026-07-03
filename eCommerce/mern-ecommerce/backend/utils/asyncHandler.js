// Express doesn't automatically catch errors thrown inside async route
// handlers — an unhandled rejection would just hang the request. This
// wrapper catches any rejected promise and forwards it to next(), so it
// lands in our errorMiddleware instead of crashing the server.
//
// Usage:  router.get('/', asyncHandler(async (req, res) => { ... }))
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
