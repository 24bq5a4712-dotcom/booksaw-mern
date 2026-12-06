const User = require('../models/User');
const { readToken } = require('../utils/security');
const { HttpError, wrap } = require('../utils/http');

// requireAuth() allows any signed-in account; requireAuth('seller') only sellers.
const requireAuth = (...roles) => wrap(async (req, res, next) => {
  const header = req.headers.authorization || '';
  let token = null;
  try { token = header.startsWith('Bearer ') && readToken(header.slice(7)); } catch { token = null; }
  const user = token && await User.findById(token.sub);
  if (!user) throw new HttpError(401, 'Please sign in to continue');
  if (user.blocked) throw new HttpError(403, 'This account has been blocked');
  if (roles.length && !roles.includes(user.role)) throw new HttpError(403, 'You do not have access to this');
  req.user = user;
  next();
});

module.exports = { requireAuth };
