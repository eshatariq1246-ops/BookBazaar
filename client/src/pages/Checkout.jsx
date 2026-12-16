import { useState } from 'react';
import { useNavigate } from 'react-router';
import { apiRequest } from '../services/api.js';
import useCart from '../hooks/useCart.js';
import CartSummary from '../components/CartSummary.jsx';
import EmptyState from '../components/EmptyState.jsx';
import '../styles/orders.css';

function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ address: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};
    if (form.address.trim().length < 5) {
      newErrors.address = 'Please enter your full address (at least 5 characters)';
    }
    if (!/^[0-9+\- ]{7,15}$/.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid phone number (7 to 15 digits)';
    }
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    try {
      await apiRequest('/api/orders', 'POST', {
        bookIds: items.map((item) => item._id),
        address: form.address.trim(),
        phone: form.phone.trim(),
      });

      clearCart();
      navigate('/orders', { state: { message: 'Order placed successfully!' } });
    } catch (err) {
      setServerError(err.message);
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <h2>Checkout</h2>
        <EmptyState
          message="Your cart is empty."
          linkTo="/browse"
          linkText="Browse books"
        />
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Checkout</h2>

      <CartSummary count={items.length} total={total} />

      <form className="form" onSubmit={handleSubmit}>
        <h3>Delivery details</h3>

        {serverError && <p className="error-box">{serverError}</p>}

        <label htmlFor="address">Address</label>
        <textarea
          id="address"
          name="address"
          rows="3"
          value={form.address}
          onChange={handleChange}
        />
        {errors.address && <p className="error">{errors.address}</p>}

        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
        {errors.phone && <p className="error">{errors.phone}</p>}

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? 'Placing order...' : 'Place order'}
        </button>
      </form>
    </div>
  );
}

export default Checkout;