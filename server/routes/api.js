const express = require('express');
const { wrap } = require('../utils/http');
const { requireAuth } = require('../middleware/auth');
const auth = require('../controllers/authController');
const books = require('../controllers/bookController');
const orders = require('../controllers/orderController');
const wishlist = require('../controllers/wishlistController');
const seller = require('../controllers/sellerController');
const admin = require('../controllers/adminController');

const router = express.Router();
const customer = requireAuth('user');
const isSeller = requireAuth('seller');
const isAdmin = requireAuth('admin');

router.post('/auth/register', wrap(auth.register));
router.post('/auth/login', wrap(auth.login));
router.get('/auth/me', requireAuth(), wrap(auth.me));
router.put('/auth/me', requireAuth(), wrap(auth.updateProfile));

router.get('/home', wrap(books.home));
router.get('/genres', wrap(books.genres));
router.get('/books', wrap(books.list));
router.get('/books/:id', wrap(books.getOne));
router.post('/subscribe', wrap(books.subscribe));

router.post('/orders', customer, wrap(orders.create));
router.get('/orders/mine', customer, wrap(orders.mine));
router.get('/wishlist', customer, wrap(wishlist.list));
router.post('/wishlist/:id', customer, wrap(wishlist.add));
router.delete('/wishlist/:id', customer, wrap(wishlist.remove));

router.get('/seller/books', isSeller, wrap(seller.myBooks));
router.post('/seller/books', isSeller, wrap(seller.addBook));
router.put('/seller/books/:id', isSeller, wrap(seller.updateBook));
router.delete('/seller/books/:id', isSeller, wrap(seller.deleteBook));
router.get('/seller/orders', isSeller, wrap(seller.orders));
router.put('/seller/orders/:orderId/items/:itemId', isSeller, wrap(seller.updateStatus));

router.get('/admin/stats', isAdmin, wrap(admin.stats));
router.get('/admin/accounts', isAdmin, wrap(admin.accounts));
router.put('/admin/accounts/:id', isAdmin, wrap(admin.updateAccount));
router.delete('/admin/accounts/:id', isAdmin, wrap(admin.deleteAccount));
router.get('/admin/accounts/:id/orders', isAdmin, wrap(admin.accountOrders));
router.get('/admin/books', isAdmin, wrap(admin.books));
router.put('/admin/books/:id', isAdmin, wrap(admin.updateBook));
router.delete('/admin/books/:id', isAdmin, wrap(admin.deleteBook));

module.exports = router;
