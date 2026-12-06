const User = require('../models/User');
const { adminCode } = require('../config');
const { hashPassword, verifyPassword, createToken } = require('../utils/security');
const { HttpError, required, text } = require('../utils/http');

const publicUser = (u) => ({ id: String(u._id), name: u.name, email: u.email, role: u.role, blocked: u.blocked, createdAt: u.createdAt });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkPassword(password) {
  if (typeof password !== 'string' || password.length < 6 || password.length > 100) {
    throw new HttpError(400, 'Password must be 6 to 100 characters');
  }
}

async function register(req, res) {
  const { name, email } = required(req.body, ['name', 'email']);
  const { password } = req.body;
  const role = ['user', 'seller', 'admin'].includes(req.body.role) ? req.body.role : 'user';
  if (!EMAIL.test(email)) throw new HttpError(400, 'Enter a valid email address');
  checkPassword(password);
  if (role === 'admin' && (!adminCode || req.body.adminCode !== adminCode)) {
    throw new HttpError(403, 'Invalid admin code');
  }
  if (await User.findOne({ email: email.toLowerCase() })) throw new HttpError(409, 'This email is already registered');
  const user = await User.create({ name, email: email.toLowerCase(), passwordHash: hashPassword(password), role });
  res.status(201).json({ token: createToken(user._id), user: publicUser(user) });
}

// Simple brute-force protection: 10 failed logins per email in 15 minutes.
const failures = new Map();

async function login(req, res) {
  const email = text(req.body.email).toLowerCase();
  const recent = (failures.get(email) || []).filter((t) => Date.now() - t < 15 * 60 * 1000);
  if (recent.length >= 10) throw new HttpError(429, 'Too many attempts. Try again in 15 minutes');
  const user = email && await User.findOne({ email });
  if (!user || typeof req.body.password !== 'string' || !verifyPassword(req.body.password, user.passwordHash)) {
    failures.set(email, [...recent, Date.now()]);
    throw new HttpError(401, 'Wrong email or password');
  }
  if (user.blocked) throw new HttpError(403, 'This account has been blocked');
  failures.delete(email);
  res.json({ token: createToken(user._id), user: publicUser(user) });
}

async function me(req, res) {
  res.json(publicUser(req.user));
}

async function updateProfile(req, res) {
  const { name } = required(req.body, ['name']);
  req.user.name = name;
  if (req.body.newPassword) {
    if (typeof req.body.currentPassword !== 'string' || !verifyPassword(req.body.currentPassword, req.user.passwordHash)) {
      throw new HttpError(400, 'Current password is wrong');
    }
    checkPassword(req.body.newPassword);
    req.user.passwordHash = hashPassword(req.body.newPassword);
  }
  await req.user.save();
  res.json(publicUser(req.user));
}

module.exports = { register, login, me, updateProfile, publicUser, EMAIL };
