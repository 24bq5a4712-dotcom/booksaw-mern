import { useEffect, useState } from 'react';
import { api } from './api';

export const money = (n) => `$ ${Number(n).toFixed(2)}`;
export const date = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

// The template's product card. data-book is read by one document-level handler,
// so buttons also work on the slider's cloned slides.
export function BookCard({ book, children }) {
  const data = JSON.stringify({ _id: book._id, title: book.title, author: book.author, price: book.price, image: book.image });
  const cover = book.image.startsWith('/images/') ? 'product-item' : 'product-item uploaded';
  return (
    <div className="product-item">
      <figure className="product-style">
        <a href={`/book/${book._id}`}><img src={book.image} alt="Books" className={cover} /></a>
        <button type="button" className="add-to-cart" data-product-tile="add-to-cart" data-book={data}>Add to Cart</button>
      </figure>
      <figcaption>
        <h3><a href={`/book/${book._id}`}>{book.title}</a></h3>
        <span>{book.author}</span>
        <div className="item-price">
          {book.prevPrice ? <span className="prev-price">{money(book.prevPrice)}</span> : null}{money(book.price)}
        </div>
        {children}
      </figcaption>
    </div>
  );
}

// A page section styled like the template's section headers.
export function Page({ subtitle, title, children }) {
  return (
    <section className="bookshelf py-5 my-5 app-page">
      <div className="container">
        <div className="section-header align-center">
          <div className="title"><span>{subtitle}</span></div>
          <h2 className="section-title">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

// Loads data from the API; reload() fetches it again.
export function useData(path) {
  const [state, setState] = useState({ path: null, data: null, error: '' });
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let live = true;
    api(path)
      .then((data) => live && setState({ path, data, error: '' }))
      .catch((e) => live && setState({ path, data: null, error: e.message }));
    return () => { live = false; };
  }, [path, version]);
  const fresh = state.path === path;
  return { data: fresh ? state.data : null, error: fresh ? state.error : '', reload: () => setVersion((v) => v + 1) };
}

export function Status({ error, data, empty }) {
  if (error) return <p className="app-message">{error}</p>;
  if (!data) return <p className="app-message">Loading…</p>;
  if (Array.isArray(data) && !data.length) return <p className="app-message">{empty}</p>;
  return null;
}

export function Field({ label, ...props }) {
  const Tag = props.as || 'input';
  const { as, ...rest } = props;
  return (
    <label className="app-field">
      <span>{label}</span>
      <Tag {...rest} />
    </label>
  );
}

export const values = (form) => Object.fromEntries(new FormData(form));
