import { useState } from 'react';
import { api } from '../api';
import { Field, Page, Status, date, money, useData, values } from '../components';
import { notify, setCart, useStore } from '../store';
import { navigate } from '../router';

// Luhn check catches mistyped card numbers.
const validCard = (n) => /^\d{13,19}$/.test(n) && [...n].reverse().reduce((sum, d, i) => {
  const v = Number(d) * (i % 2 ? 2 : 1);
  return sum + (v > 9 ? v - 9 : v);
}, 0) % 10 === 0;

export function Cart() {
  const cart = useStore((s) => s.cart);
  const user = useStore((s) => s.user);
  const [method, setMethod] = useState('cod');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const total = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
  const change = (id, qty) => setCart(qty < 1 ? cart.filter((l) => l.book !== id) : cart.map((l) => (l.book === id ? { ...l, qty: Math.min(qty, 20) } : l)));

  const order = async (event) => {
    event.preventDefault();
    const data = values(event.currentTarget);
    const payment = { method };
    if (method === 'card') {
      const number = data.cardNumber.replace(/\s/g, '');
      const [, month, year] = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(data.expiry) || [];
      if (!validCard(number)) return setError('Enter a valid card number');
      if (!month || new Date(2000 + Number(year), Number(month)) <= new Date()) return setError('Enter a valid expiry date (MM/YY)');
      if (!/^\d{3,4}$/.test(data.cvv)) return setError('Enter a valid CVV');
      payment.last4 = number.slice(-4); // only these four digits are sent
    }
    const { name, phone, address, city, pincode } = data;
    setBusy(true);
    setError('');
    try {
      await api('/orders', { method: 'POST', body: { items: cart.map(({ book, qty }) => ({ book, qty })), shipping: { name, phone, address, city, pincode }, payment } });
      setCart([]);
      notify('Order placed');
      navigate('/orders');
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  if (!cart.length) {
    return (
      <Page subtitle="Shopping" title="Your Cart">
        <p className="app-message">Your cart is empty. <a href="/store">Browse books</a></p>
      </Page>
    );
  }
  return (
    <Page subtitle="Shopping" title="Your Cart">
      <div className="table-responsive">
        <table className="app-table">
          <thead><tr><th>Book</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr></thead>
          <tbody>
            {cart.map((l) => (
              <tr key={l.book}>
                <td><img src={l.image} alt="" className="app-thumb" /> {l.title}</td>
                <td>{money(l.price)}</td>
                <td>
                  <button type="button" className="app-step" onClick={() => change(l.book, l.qty - 1)}>−</button>
                  {l.qty}
                  <button type="button" className="app-step" onClick={() => change(l.book, l.qty + 1)}>+</button>
                </td>
                <td>{money(l.price * l.qty)}</td>
                <td><button type="button" className="app-link" onClick={() => change(l.book, 0)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="app-total">Total: {money(total)}</h3>
      {!user && <p className="app-message"><a href="/account?next=/cart">Sign in</a> to place your order.</p>}
      {user && user.role !== 'user' && <p className="app-message">Sign in with a customer account to order.</p>}
      {user?.role === 'user' && (
        <form className="app-form" onSubmit={order}>
          <h3>Shipping details</h3>
          <Field label="Full name" name="name" defaultValue={user.name} required />
          <Field label="Phone" name="phone" type="tel" required />
          <Field label="Address" name="address" required />
          <Field label="City" name="city" required />
          <Field label="PIN / postal code" name="pincode" required />
          <h3>Payment</h3>
          <Field label="Method" as="select" value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="cod">Cash on delivery</option>
            <option value="card">Credit card (demo)</option>
          </Field>
          {method === 'card' && (
            <>
              <p>Demo only: no money is charged. Use the test number 4111 1111 1111 1111.</p>
              <Field label="Card number" name="cardNumber" inputMode="numeric" autoComplete="off" required />
              <Field label="Expiry (MM/YY)" name="expiry" autoComplete="off" required />
              <Field label="CVV" name="cvv" type="password" autoComplete="off" required />
            </>
          )}
          {error && <p className="app-error">{error}</p>}
          <button className="btn btn-outline-accent" disabled={busy}>Place order</button>
        </form>
      )}
    </Page>
  );
}

export function Orders() {
  const orders = useData('/orders/mine');
  return (
    <Page subtitle="Track your purchases" title="My Orders">
      <Status {...orders} empty="You have not ordered anything yet." />
      {(orders.data || []).map((o) => <OrderCard order={o} key={o._id} />)}
    </Page>
  );
}

export function OrderCard({ order, children }) {
  return (
    <div className="app-card">
      <p>
        <strong>Order {order._id.slice(-8)}</strong> · Placed {date(order.createdAt)} · Delivery by {date(order.deliveryDate)}
      </p>
      <p>
        {order.shipping.name}, {order.shipping.address}, {order.shipping.city} {order.shipping.pincode} · {order.shipping.phone}
      </p>
      <div className="table-responsive">
        <table className="app-table">
          <tbody>
            {order.items.map((i) => (
              <tr key={i._id}>
                <td><img src={i.image} alt="" className="app-thumb" /> {i.title}</td>
                <td>{i.qty} × {money(i.price)}</td>
                <td>{children ? children(i) : i.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {order.total != null && (
        <p><strong>Total: {money(order.total)}</strong> · {order.payment.method === 'card' ? `Card ending ${order.payment.last4}` : 'Cash on delivery'}</p>
      )}
    </div>
  );
}
