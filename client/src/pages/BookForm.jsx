import { useState } from 'react';
import { Field, values } from '../components';
import { notify } from '../store';

// Shrinks a chosen cover to at most 600px wide before saving it with the book.
function resize(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 600 / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(img.src);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => reject(new Error('That file is not an image'));
    img.src = URL.createObjectURL(file);
  });
}

export default function BookForm({ book, onSave, onCancel }) {
  const [image, setImage] = useState(book?.image || '');
  const choose = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try { setImage(await resize(file)); } catch (e) { notify(e.message); }
  };
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { cover, ...data } = values(form);
    if (await onSave({ ...data, image })) { form.reset(); setImage(''); }
  };
  return (
    <form className="app-form" onSubmit={submit}>
      <h3>{book ? 'Edit book' : 'Add a book'}</h3>
      <Field label="Title" name="title" defaultValue={book?.title} required />
      <Field label="Author" name="author" defaultValue={book?.author} required />
      <Field label="Genre" name="genre" defaultValue={book?.genre} list="genre-options" required />
      <datalist id="genre-options">
        {['Business', 'Technology', 'Romantic', 'Adventure', 'Fictional'].map((g) => <option key={g} value={g} />)}
      </datalist>
      <Field label="Description" name="description" as="textarea" rows="3" defaultValue={book?.description} />
      <Field label="Price ($)" name="price" type="number" step="0.01" min="0.01" defaultValue={book?.price} required />
      <Field label="Old price ($, optional)" name="prevPrice" type="number" step="0.01" min="0" defaultValue={book?.prevPrice ?? ''} />
      <Field label="Copies in stock" name="stock" type="number" min="0" step="1" defaultValue={book?.stock ?? 10} required />
      <Field label="Cover image" name="cover" type="file" accept="image/*" onChange={choose} />
      {image && <img src={image} alt="Cover preview" className="app-thumb" />}
      <div className="app-actions">
        <button className="btn btn-outline-accent">{book ? 'Save changes' : 'Add book'}</button>
        {onCancel && <button type="button" className="btn btn-outline-accent" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
