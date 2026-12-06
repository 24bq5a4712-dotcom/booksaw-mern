// Password hashing (scrypt) and signed login tokens (JWT, HS256) using Node's crypto.
const crypto = require('crypto');
const { jwtSecret } = require('../config');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  return `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = stored.split(':');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), crypto.scryptSync(password, salt, 64));
}

const encode = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
const sign = (data) => crypto.createHmac('sha256', jwtSecret).update(data).digest('base64url');

function createToken(userId, days = 7) {
  const data = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: String(userId), exp: Math.floor(Date.now() / 1000) + days * 86400 })}`;
  return `${data}.${sign(data)}`;
}

function readToken(token) {
  const [header, payload, signature] = String(token).split('.');
  if (!signature) return null;
  const expected = Buffer.from(sign(`${header}.${payload}`));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return null;
  const body = JSON.parse(Buffer.from(payload, 'base64url').toString());
  return body.exp > Date.now() / 1000 ? body : null;
}

module.exports = { hashPassword, verifyPassword, createToken, readToken };
