import { useState } from 'react';
import { useNavigate } from 'react-router';
import useCart from '../hooks/useCart.js';
import CartItem from '../components/CartItem.jsx';
import CartSummary from '../components/CartSummary.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import EmptyState from '../components/EmptyState.jsx';
import '../styles/orders.css';

function Cart() {
  const { items, removeFromCart, total } = useCart();
  const [itemToRemove, setItemToRemove] = useState(null);
  const navigate = useNavigate();

  function confirmRemove() {
    removeFromCart(itemToRemove._id);
    setItemToRemove(null);
  }

  if (items.length === 0) {
    return (
      <div className="page">
        <h2>My Cart</h2>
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
      <h2>My Cart</h2>

      {items.map((item) => (
        <CartItem key={item._id} item={item} onRemove={setItemToRemove} />
      ))}

      <CartSummary count={items.length} total={total}>
        <button className="btn" onClick={() => navigate('/checkout')}>
          Proceed to checkout
        </button>
      </CartSummary>

      {itemToRemove && (
        <ConfirmDialog
          message={'Remove "' + itemToRemove.title + '" from your cart?'}
          onConfirm={confirmRemove}
          onCancel={() => setItemToRemove(null)}
        />
      )}
    </div>
  );
}

export default Cart;