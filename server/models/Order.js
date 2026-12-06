const mongoose = require('mongoose');
const { ObjectId } = mongoose.Schema.Types;

const STATUSES = ['Ordered', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled'];

const itemSchema = new mongoose.Schema({
  book: { type: ObjectId, ref: 'Book' },
  seller: { type: ObjectId, ref: 'User', default: null },
  title: String,
  author: String,
  image: String,
  price: Number,
  qty: Number,
  status: { type: String, enum: STATUSES, default: 'Ordered' }
});

const orderSchema = new mongoose.Schema({
  user: { type: ObjectId, ref: 'User', required: true },
  items: [itemSchema],
  shipping: { name: String, phone: String, address: String, city: String, pincode: String },
  payment: { method: String, last4: String },
  total: Number,
  deliveryDate: Date
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
module.exports.STATUSES = STATUSES;
