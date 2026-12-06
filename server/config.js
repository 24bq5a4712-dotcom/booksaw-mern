const path = require('path');
const crypto = require('crypto');

try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch (e) { if (e.code !== 'ENOENT') throw e; }

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || jwtSecret.startsWith('replace-with')) {
  console.warn('JWT_SECRET is not set: using a temporary one (logins reset on restart).');
  jwtSecret = crypto.randomBytes(32).toString('hex');
}
let adminCode = process.env.ADMIN_SIGNUP_CODE || '';
if (adminCode.startsWith('choose-your-own')) adminCode = '';

module.exports = {
  port: Number(process.env.PORT) || 5050,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/booksaw',
  jwtSecret,
  adminCode
};
