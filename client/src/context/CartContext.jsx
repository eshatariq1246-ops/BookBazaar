import { createContext, useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth.js';

export const CartContext = createContext();

function readCart(key) {
  if (!key) return [];
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    return [];
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth();

  // har user ki cart apni key mein: cart_<user id>
  const key = user ? 'cart_' + user.id : null;

  const [items, setItems] = useState(() => readCart(key));
  const [loadedKey, setLoadedKey] = useState(key);

  // user badle (login ya logout) to us ki cart load karo
  useEffect(() => {
    setItems(readCart(key));
    setLoadedKey(key);
  }, [key]);

  // save sirf tab karo jab sahi user ki cart load ho chuki ho
  useEffect(() => {
    if (key && loadedKey === key) {
      localStorage.setItem(key, JSON.stringify(items));
    }
  }, [items, key, loadedKey]);

  function addToCart(book) {
    if (items.some((item) => item._id === book._id)) return;

    setItems([
      ...items,
      {
        _id: book._id,
        title: book.title,
        author: book.author,
        price: book.price,
        image: book.image,
      },
    ]);
  }

  function removeFromCart(id) {
    setItems(items.filter((item) => item._id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}