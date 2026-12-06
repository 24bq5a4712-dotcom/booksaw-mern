import { useState } from 'react';
import { api } from '../api';
import { Page, Status, date, money, useData, values, Field } from '../components';
import { notify } from '../store';
import BookForm from './BookForm';
import { OrderCard } from './Cart';

const STATUSES = ['Ordered', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled'];

// Calls the API, shows the result, and returns true when it worked.
async function run(path, options, done) {
  try {
    await api(path, options);
    notify(done);
    return true;
  } catch (e) {
    notify(e.message);
    return false;
  }
}

function Tabs({ base, items, active }) {
  return (
    <ul className="tabs">
      {items.map(([key, label]) => (
        <li key={key} className={active === key ? 'active tab' : 'tab'}><a href={key ? `${base}/${key}` : base}>{label}</a></li>
      ))}
      <li className="tab"><a href="/account">Profile / Logout</a></li>
    </ul>
  );
}

// ---------- Seller ----------
export function Seller({ tab }) {
  return (
    <Page subtitle="Seller" title="Seller Dashboard">
      <Tabs base="/seller" active={tab} items={[['', 'My Books'], ['add', 'Add Book'], ['orders', 'Orders']]} />
      {tab === '' && <BookTable base="/seller" />}
      {tab === 'add' && <BookForm onSave={(body) => run('/seller/books', { method: 'POST', body }, 'Book added')} />}
      {tab === 'orders' && <SellerOrders />}
    </Page>
  );
}

function BookTable({ base }) {
  const books = useData(`${base}/books`);
  const [editing, setEditing] = useState(null);

  const save = async (body) => {
    const ok = await run(`${base}/books/${editing._id}`, { method: 'PUT', body }, 'Book updated');
    if (ok) { setEditing(null); books.reload(); }
    return ok;
  };
  const remove = async (book) => {
    if (window.confirm(`Delete "${book.title}"?`) && await run(`${base}/books/${book._id}`, { method: 'DELETE' }, 'Book deleted')) books.reload();
  };

  if (editing) return <BookForm key={editing._id} book={editing} onSave={save} onCancel={() => setEditing(null)} />;
  return (
    <>
      <Status {...books} empty="No books yet." />
      {books.data?.length > 0 && (
        <div className="table-responsive">
          <table className="app-table">
            <thead><tr><th>Book</th><th>Author</th><th>Genre</th><th>Price</th><th>Stock</th><th></th></tr></thead>
            <tbody>
              {books.data.map((b) => (
                <tr key={b._id}>
                  <td><img src={b.image} alt="" className="app-thumb" /> {b.title}{!b.active && ' (hidden)'}</td>
                  <td>{b.author}</td><td>{b.genre}</td><td>{money(b.price)}</td><td>{b.stock}</td>
                  <td>
                    <button type="button" className="app-link" onClick={() => setEditing(b)}>Edit</button>
                    <button type="button" className="app-link" onClick={() => remove(b)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function SellerOrders() {
  const orders = useData('/seller/orders');
  const update = async (order, item, status) => {
    await run(`/seller/orders/${order._id}/items/${item._id}`, { method: 'PUT', body: { status } }, 'Status updated');
    orders.reload();
  };
  return (
    <>
      <Status {...orders} empty="No orders yet." />
      {(orders.data || []).map((o) => (
        <OrderCard order={o} key={o._id}>
          {(item) => (['Delivered', 'Cancelled'].includes(item.status) ? item.status : (
            <select aria-label={`Status of ${item.title}`} value={item.status} onChange={(e) => update(o, item, e.target.value)}>
              {STATUSES.slice(STATUSES.indexOf(item.status)).map((s) => <option key={s}>{s}</option>)}
            </select>
          ))}
        </OrderCard>
      ))}
    </>
  );
}

// ---------- Admin ----------
export function Admin({ tab }) {
  return (
    <Page subtitle="Administrator" title="Admin Dashboard">
      <Tabs base="/admin" active={tab} items={[['', 'Overview'], ['users', 'Users'], ['sellers', 'Sellers'], ['books', 'Books']]} />
      {tab === '' && <Overview />}
      {tab === 'users' && <Accounts key="user" role="user" />}
      {tab === 'sellers' && <Accounts key="seller" role="seller" />}
      {tab === 'books' && <BookTable base="/admin" />}
    </Page>
  );
}

function Overview() {
  const stats = useData('/admin/stats');
  if (!stats.data) return <Status {...stats} />;
  const items = [['Users', stats.data.users], ['Sellers', stats.data.sellers], ['Books', stats.data.books], ['Total Orders', stats.data.orders]];
  const max = Math.max(1, ...items.map(([, n]) => n));
  return (
    <>
      <div className="row">
        {items.map(([label, n]) => (
          <div className="col-md-3" key={label}><div className="app-card app-stat"><span>{label}</span><h3>{n}</h3></div></div>
        ))}
      </div>
      <div className="app-chart">
        {items.map(([label, n]) => (
          <div key={label}><div className="app-bar" style={{ height: `${(n / max) * 180}px` }} title={`${label}: ${n}`}></div><span>{label}</span></div>
        ))}
      </div>
    </>
  );
}

function Accounts({ role }) {
  const accounts = useData(`/admin/accounts?role=${role}`);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);

  const act = async (account, options, done) => {
    const ok = await run(`/admin/accounts/${account.id}`, options, done);
    if (ok) accounts.reload();
    return ok;
  };

  if (viewing) return <AccountOrders account={viewing} onBack={() => setViewing(null)} />;
  if (editing) {
    return (
      <form className="app-form" onSubmit={async (e) => { e.preventDefault(); if (await act(editing, { method: 'PUT', body: values(e.currentTarget) }, 'Saved')) setEditing(null); }}>
        <h3>Edit account</h3>
        <Field label="Name" name="name" defaultValue={editing.name} required />
        <Field label="Email" name="email" type="email" defaultValue={editing.email} required />
        <div className="app-actions">
          <button className="btn btn-outline-accent">Save</button>
          <button type="button" className="btn btn-outline-accent" onClick={() => setEditing(null)}>Cancel</button>
        </div>
      </form>
    );
  }
  return (
    <>
      <Status {...accounts} empty="No accounts yet." />
      {accounts.data?.length > 0 && (
        <div className="table-responsive">
          <table className="app-table">
            <thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {accounts.data.map((a) => (
                <tr key={a.id}>
                  <td>{a.name}</td><td>{a.email}</td><td>{date(a.createdAt)}</td><td>{a.blocked ? 'Blocked' : 'Active'}</td>
                  <td>
                    <button type="button" className="app-link" onClick={() => act(a, { method: 'PUT', body: { blocked: !a.blocked } }, a.blocked ? 'Unblocked' : 'Blocked')}>{a.blocked ? 'Unblock' : 'Block'}</button>
                    <button type="button" className="app-link" onClick={() => setEditing(a)}>Edit</button>
                    <button type="button" className="app-link" onClick={() => window.confirm(`Delete ${a.name}?`) && act(a, { method: 'DELETE' }, 'Account deleted')}>Delete</button>
                    <button type="button" className="app-link" onClick={() => setViewing(a)}>View orders</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function AccountOrders({ account, onBack }) {
  const orders = useData(`/admin/accounts/${account.id}/orders`);
  return (
    <>
      <p><button type="button" className="app-link" onClick={onBack}>← Back</button> Orders for {account.name}</p>
      <Status {...orders} empty="No orders." />
      {(orders.data || []).map((o) => <OrderCard order={o} key={o._id} />)}
    </>
  );
}
