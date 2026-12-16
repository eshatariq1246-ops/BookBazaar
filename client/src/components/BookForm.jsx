import { useState } from 'react';

const emptyForm = {
  title: '',
  author: '',
  subject: '',
  price: '',
  condition: 'good',
  image: '',
  description: '',
};

export default function BookForm({ initial, onSubmit, submitting, serverError, buttonText }) {
  const [form, setForm] = useState(initial ? { ...emptyForm, ...initial } : emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (form.title.trim().length < 2) {
      newErrors.title = 'Title must be at least 2 characters';
    }
    if (!form.author.trim()) {
      newErrors.author = 'Author is required';
    }
    if (!form.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (form.price === '' || Number(form.price) < 0) {
      newErrors.price = 'Enter a valid price';
    }
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      title: form.title.trim(),
      author: form.author.trim(),
      subject: form.subject.trim(),
      price: Number(form.price),
      condition: form.condition,
      image: form.image.trim(),
      description: form.description.trim(),
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {serverError && <p className="error-box">{serverError}</p>}

      <label htmlFor="title">Title</label>
      <input id="title" name="title" value={form.title} onChange={handleChange} />
      {errors.title && <p className="error">{errors.title}</p>}

      <label htmlFor="author">Author</label>
      <input id="author" name="author" value={form.author} onChange={handleChange} />
      {errors.author && <p className="error">{errors.author}</p>}

      <label htmlFor="subject">Subject</label>
      <input id="subject" name="subject" value={form.subject} onChange={handleChange} />
      {errors.subject && <p className="error">{errors.subject}</p>}

      <label htmlFor="price">Price (Rs.)</label>
      <input
        id="price"
        name="price"
        type="number"
        value={form.price}
        onChange={handleChange}
      />
      {errors.price && <p className="error">{errors.price}</p>}

      <label htmlFor="condition">Condition</label>
      <select id="condition" name="condition" value={form.condition} onChange={handleChange}>
        <option value="new">New</option>
        <option value="good">Good</option>
        <option value="fair">Fair</option>
      </select>

      <label htmlFor="image">Image URL (optional)</label>
      <input id="image" name="image" value={form.image} onChange={handleChange} />

      <label htmlFor="description">Description (optional)</label>
      <textarea
        id="description"
        name="description"
        rows="3"
        value={form.description}
        onChange={handleChange}
      />

      <button className="btn" type="submit" disabled={submitting}>
        {submitting ? 'Saving...' : buttonText}
      </button>
    </form>
  );
}