import { useState } from 'react';
import { api } from '../api';
import { Field, Page, values } from '../components';
import { notify, setUser, signIn, signOut, useStore } from '../store';
import { navigate } from '../router';

const ROLES = [['user', 'Customer'], ['seller', 'Seller'], ['admin', 'Admin']];
export const home = { user: '/account', seller: '/seller', admin: '/admin' };

export default function Account({ search }) {
  const user = useStore((s) => s.user);
  return user ? <Profile user={user} /> : <SignIn search={search} />;
}

function SignIn({ search }) {
  const [role, setRole] = useState('user');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const label = ROLES.find(([r]) => r === role)[1];

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const body = { ...values(event.currentTarget), role };
      const result = await api(creating ? '/auth/register' : '/auth/login', { method: 'POST', body });
      signIn(result);
      const next = new URLSearchParams(search).get('next');
      navigate(next && next.startsWith('/') && !next.startsWith('//') ? next : home[result.user.role]);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <Page subtitle="My account" title={creating ? `${label} Registration` : 'Sign In'}>
      {creating && (
        <ul className="tabs">
          {ROLES.map(([r, name]) => <li key={r} className={role === r ? 'active tab' : 'tab'} onClick={() => setRole(r)}>{name}</li>)}
        </ul>
      )}
      <form className="app-form" onSubmit={submit}>
        {creating && <Field label="Name" name="name" required />}
        <Field label="Email address" name="email" type="email" required />
        <Field label="Password" name="password" type="password" minLength={creating ? 6 : undefined} required />
        {creating && role === 'admin' && <Field label="Admin code" name="adminCode" type="password" required />}
        {error && <p className="app-error">{error}</p>}
        <button className="btn btn-outline-accent">{creating ? 'Sign up' : 'Log in'}</button>
        <p>
          {creating ? 'Already have an account? ' : "Don't have an account? "}
          <button type="button" className="app-link" onClick={() => { setCreating(!creating); setError(''); }}>
            {creating ? 'Log in' : 'Sign up'}
          </button>
        </p>
      </form>
    </Page>
  );
}

function Profile({ user }) {
  const save = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      setUser(await api('/auth/me', { method: 'PUT', body: values(form) }));
      form.currentPassword.value = '';
      form.newPassword.value = '';
      notify('Profile saved');
    } catch (e) {
      notify(e.message);
    }
  };
  return (
    <Page subtitle={user.email} title={`Hello, ${user.name}`}>
      <ul className="tabs">
        {user.role === 'user' && <><li className="tab"><a href="/orders">My Orders</a></li><li className="tab"><a href="/wishlist">My Wishlist</a></li><li className="tab"><a href="/cart">Cart</a></li></>}
        {user.role === 'seller' && <li className="tab"><a href="/seller">Seller Dashboard</a></li>}
        {user.role === 'admin' && <li className="tab"><a href="/admin">Admin Dashboard</a></li>}
        <li className="tab" onClick={() => { signOut(); navigate('/account'); }}>Logout</li>
      </ul>
      <form className="app-form" onSubmit={save}>
        <h3>Profile</h3>
        <Field label="Name" name="name" defaultValue={user.name} required />
        <Field label="Current password (only to change it)" name="currentPassword" type="password" />
        <Field label="New password" name="newPassword" type="password" minLength={6} />
        <button className="btn btn-outline-accent">Save</button>
      </form>
    </Page>
  );
}
