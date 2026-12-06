// Validation shared by seller and admin when creating or editing a book.
const { HttpError, required, text } = require('../utils/http');

const IMAGE = /^(data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+|https?:\/\/\S+|\/?images\/[\w.-]+)$/;

function readBook(body) {
  const data = required(body, ['title', 'author', 'genre']);
  data.description = text(body.description, 2000);
  data.price = Math.round(Number(body.price) * 100) / 100;
  data.stock = Number(body.stock);
  if (!(data.price > 0 && data.price <= 100000)) throw new HttpError(400, 'Price must be more than 0');
  if (!(Number.isInteger(data.stock) && data.stock >= 0 && data.stock <= 100000)) throw new HttpError(400, 'Stock must be a whole number, 0 or more');
  data.prevPrice = Number(body.prevPrice) > 0 ? Number(body.prevPrice) : null;
  const image = typeof body.image === 'string' ? body.image.trim() : '';
  if (image.length > 1500000 || (image && !IMAGE.test(image))) throw new HttpError(400, 'Cover must be a PNG, JPG or WebP image, or an image link');
  data.image = image || '/images/tab-item1.jpg';
  return data;
}

module.exports = { readBook };
