const User = require('../models/User');
const Book = require('../models/Book');
const Order = require('../models/Order');
const { HttpError, required } = require('../utils/http');
const { publicUser, EMAIL } = require('./authController');
const { readBook } = require('./bookForm');

async function stats(req, res) {
  const [users, sellers, books, orders] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    User.countDocuments({ role: 'seller' }),
    Book.countDocuments({}),
    Order.countDocuments({})
  ]);
  res.json({ users, sellers, books, orders });
}

async function accounts(req, res) {
  const role = req.query.role === 'seller' ? 'seller' : 'user';
  res.json((await User.find({ role }).sort({ createdAt: -1 })).map(publicUser));
}

// Administrators manage customers and sellers, not other administrators.
async function managed(id) {
  const user = await User.findById(id);
  if (!user || user.role === 'admin') throw new HttpError(404, 'Account not found');
  return user;
}

async function updateAccount(req, res) {
  const user = await managed(req.params.id);
  if (typeof req.body.blocked === 'boolean') {
    user.blocked = req.body.blocked;
    // A blocked seller's books are hidden from the store.
    if (user.role === 'seller') await Book.updateMany({ seller: user._id }, { active: !user.blocked });
  } else {
    const { name, email } = required(req.body, ['name', 'email']);
    if (!EMAIL.test(email)) throw new HttpError(400, 'Enter a valid email address');
    const other = await User.findOne({ email: email.toLowerCase() });
    if (other && String(other._id) !== String(user._id)) throw new HttpError(409, 'This email is already registered');
    user.name = name;
    user.email = email.toLowerCase();
  }
  await user.save();
  res.json(publicUser(user));
}

async function deleteAccount(req, res) {
  const user = await managed(req.params.id);
  if (user.role === 'seller') await Book.deleteMany({ seller: user._id });
  await user.deleteOne();
  res.json({ message: 'Account deleted' });
}

// Orders placed by a customer, or containing a seller's books.
async function accountOrders(req, res) {
  const user = await managed(req.params.id);
  const filter = user.role === 'seller' ? { 'items.seller': user._id } : { user: user._id };
  res.json(await Order.find(filter).sort({ createdAt: -1 }));
}

async function books(req, res) {
  res.json(await Book.find({}).sort({ createdAt: -1 }));
}

async function updateBook(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book) throw new HttpError(404, 'Book not found');
  Object.assign(book, readBook(req.body));
  await book.save();
  res.json(book);
}

async function deleteBook(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book) throw new HttpError(404, 'Book not found');
  await book.deleteOne();
  res.json({ message: 'Book deleted' });
}

module.exports = { stats, accounts, updateAccount, deleteAccount, accountOrders, books, updateBook, deleteBook };
