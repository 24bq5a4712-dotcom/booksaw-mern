import { api } from '../api';
import { BookCard, Page, Status, money, useData, values } from '../components';
import { notify, useStore } from '../store';
import { navigate } from '../router';

export function Store({ search }) {
  const params = new URLSearchParams(search);
  const query = new URLSearchParams();
  for (const key of ['q', 'genre', 'sort']) if (params.get(key)) query.set(key, params.get(key));
  const books = useData(`/books?${query}`);
  const genres = useData('/genres');

  const apply = (form) => {
    const next = new URLSearchParams(Object.entries(values(form)).filter(([, v]) => v));
    navigate(`/store?${next}`);
  };

  return (
    <Page subtitle="Find your next read" title="Our Store">
      <form className="app-toolbar" key={search + (genres.data?.length || 0)} onSubmit={(e) => { e.preventDefault(); apply(e.currentTarget); }}>
        <input name="q" type="search" placeholder="Search title or author" defaultValue={params.get('q') || ''} />
        <select name="genre" defaultValue={params.get('genre') || ''} onChange={(e) => apply(e.target.form)}>
          <option value="">All genres</option>
          {(genres.data || []).map((g) => <option key={g}>{g}</option>)}
        </select>
        <select name="sort" defaultValue={params.get('sort') || ''} onChange={(e) => apply(e.target.form)}>
          <option value="">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="title">Title</option>
        </select>
        <button className="btn btn-outline-accent">Search</button>
      </form>
      <Status {...books} empty="No books match your search." />
      <div className="row">
        {(books.data || []).map((book) => <div className="col-md-3" key={book._id}><BookCard book={book} /></div>)}
      </div>
    </Page>
  );
}

export function BookDetail({ id }) {
  const { data: book, error } = useData(`/books/${encodeURIComponent(id)}`);
  const user = useStore((s) => s.user);

  const wish = async () => {
    if (!user) return navigate('/account');
    try { notify((await api(`/wishlist/${book._id}`, { method: 'POST' })).message); }
    catch (e) { notify(e.message); }
  };

  return (
    <Page subtitle="Book details" title={book ? book.title : 'Book'}>
      <Status error={error} data={book} />
      {book && (
        <div className="row justify-content-center">
          <div className="col-md-4">
            <figure className="products-thumb"><img src={book.image} alt={book.title} className="single-image" /></figure>
          </div>
          <div className="col-md-5">
            <div className="author-name">By {book.author}</div>
            <p>Genre: {book.genre}</p>
            <p>{book.description}</p>
            <div className="item-price">{money(book.price)}</div>
            <p>{book.stock > 0 ? `${book.stock} in stock` : 'Out of stock'}</p>
            {(!user || user.role === 'user') && (
              <div className="app-actions">
                <button type="button" className="btn btn-outline-accent" disabled={!book.stock} data-book={JSON.stringify({ _id: book._id, title: book.title, author: book.author, price: book.price, image: book.image })}>Add to Cart</button>
                <button type="button" className="btn btn-outline-accent" onClick={wish}>Add to Wishlist</button>
              </div>
            )}
          </div>
        </div>
      )}
    </Page>
  );
}

export function Wishlist() {
  const books = useData('/wishlist');
  const remove = async (id) => {
    try { await api(`/wishlist/${id}`, { method: 'DELETE' }); books.reload(); }
    catch (e) { notify(e.message); }
  };
  return (
    <Page subtitle="Saved for later" title="My Wishlist">
      <Status {...books} empty="Your wishlist is empty." />
      <div className="row">
        {(books.data || []).map((book) => (
          <div className="col-md-3" key={book._id}>
            <BookCard book={book}>
              <button type="button" className="app-link" onClick={() => remove(book._id)}>Remove</button>
            </BookCard>
          </div>
        ))}
      </div>
    </Page>
  );
}
