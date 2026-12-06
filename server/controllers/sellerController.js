const Book = require('../models/Book');
const Order = require('../models/Order');
const { HttpError } = require('../utils/http');
const { readBook } = require('./bookForm');

async function myBooks(req, res) {
  res.json(await Book.find({ seller: req.user._id }).sort({ createdAt: -1 }));
}

async function addBook(req, res) {
  res.status(201).json(await Book.create({ ...readBook(req.body), seller: req.user._id }));
}

async function ownBook(req) {
  const book = await Book.findOne({ _id: req.params.id, seller: req.user._id });
  if (!book) throw new HttpError(404, 'Book not found');
  return book;
}

async function updateBook(req, res) {
  const book = await ownBook(req);
  Object.assign(book, readBook(req.body));
  await book.save();
  res.json(book);
}

async function deleteBook(req, res) {
  await (await ownBook(req)).deleteOne();
  res.json({ message: 'Book deleted' });
}

// Orders containing this seller's books, showing only this seller's items.
async function orders(req, res) {
  const all = await Order.find({ 'items.seller': req.user._id }).sort({ createdAt: -1 });
  res.json(all.map((o) => ({
    _id: o._id, createdAt: o.createdAt, deliveryDate: o.deliveryDate, shipping: o.shipping,
    items: o.items.filter((i) => String(i.seller) === String(req.user._id))
  })));
}

async function updateStatus(req, res) {
  const order = await Order.findOne({ _id: req.params.orderId, 'items.seller': req.user._id });
  const item = order && order.items.find((i) => String(i._id) === req.params.itemId && String(i.seller) === String(req.user._id));
  if (!item) throw new HttpError(404, 'Order not found');
  const { status } = req.body;
  const steps = Order.STATUSES;
  if (!steps.includes(status)) throw new HttpError(400, 'Unknown status');
  if (['Delivered', 'Cancelled'].includes(item.status)) throw new HttpError(409, `This item is already ${item.status.toLowerCase()}`);
  if (status !== 'Cancelled' && steps.indexOf(status) <= steps.indexOf(item.status)) throw new HttpError(409, 'Status can only move forward');
  item.status = status;
  await order.save();
  if (status === 'Cancelled') await Book.updateOne({ _id: item.book }, { $inc: { stock: item.qty } });
  res.json({ message: 'Status updated' });
}

module.exports = { myBooks, addBook, updateBook, deleteBook, orders, updateStatus };
