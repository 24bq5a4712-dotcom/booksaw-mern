const Book = require('../models/Book');
const Subscriber = require('../models/Subscriber');
const { HttpError, text } = require('../utils/http');
const { EMAIL } = require('./authController');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/books?q=&genre=&sort=
async function list(req, res) {
  const filter = { active: true };
  const q = text(req.query.q, 100);
  const genre = text(req.query.genre, 40);
  const conditions = [];
  if (q) {
    const rx = new RegExp(escapeRegex(q), 'i');
    conditions.push({ $or: [{ title: rx }, { author: rx }, { genre: rx }] });
  }
  // A genre matches the book's own genre or the home page tab it appears under.
  if (genre) conditions.push({ $or: [{ genre }, { shelves: new RegExp(`^${escapeRegex(genre.toLowerCase())}:`) }] });
  if (conditions.length) filter.$and = conditions;
  const sorts = { price_asc: { price: 1 }, price_desc: { price: -1 }, title: { title: 1 } };
  const sort = Object.hasOwn(sorts, req.query.sort) ? sorts[req.query.sort] : { createdAt: -1 };
  res.json(await Book.find(filter).sort(sort));
}

async function genres(req, res) {
  const books = await Book.find({ active: true });
  const names = new Set(books.map((b) => b.genre));
  const tabs = ['business', 'technology', 'romantic', 'adventure', 'fictional'];
  for (const shelf of books.flatMap((b) => [...b.shelves])) {
    const name = shelf.split(':')[0];
    if (tabs.includes(name)) names.add(name[0].toUpperCase() + name.slice(1));
  }
  res.json([...names].sort());
}

// Books grouped by home page section, in display order.
async function home(req, res) {
  const books = await Book.find({ active: true });
  const sections = {};
  for (const book of books) {
    for (const shelf of book.shelves) {
      const [name, order] = shelf.split(':');
      (sections[name] = sections[name] || []).push({ order: Number(order) || 99, book });
    }
  }
  for (const name of Object.keys(sections)) {
    sections[name] = sections[name].sort((a, b) => a.order - b.order).map((entry) => entry.book);
  }
  res.json(sections);
}

async function getOne(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book || !book.active) throw new HttpError(404, 'Book not found');
  res.json(book);
}

async function subscribe(req, res) {
  const email = text(req.body.email).toLowerCase();
  if (!EMAIL.test(email)) throw new HttpError(400, 'Enter a valid email address');
  if (!(await Subscriber.findOne({ email }))) await Subscriber.create({ email });
  res.status(201).json({ message: 'Thank you for subscribing' });
}

module.exports = { list, genres, home, getOne, subscribe };
