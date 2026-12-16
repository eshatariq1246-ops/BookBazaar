import { useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import useCart from '../hooks/useCart.js';

export default function AddToCartButton({ book }) {
  const { user } = useAuth();
  const { items, addToCart } = useCart();
  const navigate = useNavigate();

  const inCart = items.some((item) => item._id === book._id);
  const isOwnBook = user && book.seller && book.seller._id === user.id;

  function handleClick() {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(book);
  }

  if (isOwnBook) {
    return (
      <button className="btn" type="button" disabled>
        This is your book
      </button>
    );
  }

  return (
    <button className="btn" type="button" onClick={handleClick} disabled={inCart}>
      {inCart ? 'Added to cart' : 'Add to cart'}
    </button>
  );
}