import jwt from 'jsonwebtoken';

// We sign a token containing just the user's id. Anything else
// (name, isAdmin, etc.) should be re-fetched from the DB when needed
// rather than trusted from an old token, in case it changes later.
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

export default generateToken;
