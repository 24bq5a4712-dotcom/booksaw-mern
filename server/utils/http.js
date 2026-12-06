class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
// Passes errors from async handlers to Express.
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const text = (value, max = 200) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
function required(body, fields) {
  const out = {};
  for (const f of fields) {
    out[f] = text(body[f]);
    if (!out[f]) throw new HttpError(400, `${f} is required`);
  }
  return out;
}
module.exports = { HttpError, wrap, text, required };
