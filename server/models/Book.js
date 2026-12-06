const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  prevPrice: { type: Number, default: null },
  stock: { type: Number, default: 25, min: 0 },
  image: { type: String, required: true },
  // Home page sections this book appears in, e.g. "featured:1" means first in Featured.
  shelves: [String],
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
