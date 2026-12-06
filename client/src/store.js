// Small shared state: signed-in user and cart (kept in the browser), plus toast messages.
import { useSyncExternalStore } from 'react';

const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } };

let state = { user: read('user', null), cart: read('cart', []), message: '' };
const listeners = new Set();
const set = (patch) => { state = { ...state, ...patch }; listeners.forEach((l) => l()); };
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
export const useStore = (pick) => useSyncExternalStore(subscribe, () => pick(state));

let timer;
export function notify(message) {
  set({ message });
  clearTimeout(timer);
  timer = setTimeout(() => set({ message: '' }), 2500);
}

export function setCart(cart) { write('cart', cart); set({ cart }); }

export function addToCart(book) {
  if (state.user && state.user.role !== 'user') return notify('Sign in with a customer account to buy books');
  const found = state.cart.find((line) => line.book === book._id);
  if (found && found.qty >= 20) return notify('You can order up to 20 copies');
  setCart(found
    ? state.cart.map((line) => (line === found ? { ...line, qty: line.qty + 1 } : line))
    : [...state.cart, { book: book._id, title: book.title, author: book.author, price: book.price, image: book.image, qty: 1 }]);
  notify(`${book.title} added to cart`);
}

export function signIn({ token, user }) {
  try { localStorage.setItem('token', token); } catch { /* storage unavailable */ }
  setUser(user);
}
export function setUser(user) { write('user', user); set({ user }); }
export function signOut() {
  try { localStorage.removeItem('token'); } catch { /* storage unavailable */ }
  setCart([]);
  setUser(null);
}
