const Book = require('../models/Book');
const { HttpError } = require('../utils/http');

async function list(req, res) {
  res.json(await Book.find({ _id: { $in: req.user.wishlist }, active: true }));
}

async function add(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book) throw new HttpError(404, 'Book not found');
  if (!req.user.wishlist.some((id) => String(id) === String(book._id))) {
    req.user.wishlist.push(book._id);
    await req.user.save();
  }
  res.json({ message: 'Added to wishlist' });
}

async function remove(req, res) {
  req.user.wishlist = req.user.wishlist.filter((id) => String(id) !== req.params.id);
  await req.user.save();
  res.json({ message: 'Removed from wishlist' });
}

module.exports = { list, add, remove };
