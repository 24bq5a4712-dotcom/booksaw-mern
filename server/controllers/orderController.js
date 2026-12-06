const Book = require('../models/Book');
const Order = require('../models/Order');
const { HttpError, required } = require('../utils/http');

// The cart sends only ids and quantities; prices always come from the database.
async function create(req, res) {
  const cart = Array.isArray(req.body.items) ? req.body.items : [];
  if (!cart.length || cart.length > 50) throw new HttpError(400, 'Your cart is empty');
  const shipping = required(req.body.shipping || {}, ['name', 'phone', 'address', 'city', 'pincode']);
  if (!/^\+?[\d\s-]{7,15}$/.test(shipping.phone)) throw new HttpError(400, 'Enter a valid phone number');

  const method = req.body.payment && req.body.payment.method;
  if (!['card', 'cod'].includes(method)) throw new HttpError(400, 'Choose a payment method');
  const payment = { method };
  if (method === 'card') {
    // Demo payment: the full card number and CVV never reach the server.
    if (!/^\d{4}$/.test(req.body.payment.last4 || '')) throw new HttpError(400, 'Card details are incomplete');
    payment.last4 = req.body.payment.last4;
  }

  const quantities = new Map();
  for (const line of cart) {
    const qty = Number(line && line.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) throw new HttpError(400, 'Quantity must be between 1 and 20');
    quantities.set(String(line.book), (quantities.get(String(line.book)) || 0) + qty);
  }

  const reserved = [];
  const giveBack = () => Promise.all(reserved.map((i) => Book.updateOne({ _id: i.book }, { $inc: { stock: i.qty } })));
  try {
    for (const [id, qty] of quantities) {
      // Atomic: only succeeds while enough copies remain.
      const book = await Book.findOneAndUpdate(
        { _id: id, active: true, stock: { $gte: qty } },
        { $inc: { stock: -qty } },
        { new: true }
      );
      if (!book) throw new HttpError(409, 'A book in your cart is out of stock or no longer available');
      reserved.push({ book: book._id, seller: book.seller, title: book.title, author: book.author, image: book.image, price: book.price, qty });
    }
    const total = Math.round(reserved.reduce((sum, i) => sum + i.price * i.qty, 0) * 100) / 100;
    const order = await Order.create({
      user: req.user._id, items: reserved, shipping, payment, total,
      deliveryDate: new Date(Date.now() + 7 * 86400000)
    });
    res.status(201).json(order);
  } catch (error) {
    await giveBack();
    throw error;
  }
}

async function mine(req, res) {
  res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 }));
}

module.exports = { create, mine };
