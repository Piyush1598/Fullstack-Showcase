import jwt from 'jsonwebtoken';
import asyncHandler from '../utils/asyncHandler.js';
import User from '../models/User.js';

// "protect" runs before any route that requires a logged-in user.
// Client sends:  Authorization: Bearer <token>
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Throws if the token is missing, expired, or signed with a
      // different secret — caught below.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach the user (minus password) to req so every downstream
      // handler can read req.user without re-querying the DB itself.
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        res.status(401);
        throw new Error('User no longer exists');
      }

      return next();
    } catch (error) {
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token provided');
  }
});

// "admin" must run AFTER protect, since it relies on req.user already
// being set. Middleware chains like this run left to right:
//   router.delete('/:id', protect, admin, deleteProduct)
export const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next();
  }
  res.status(403);
  throw new Error('Not authorized as an admin');
};
