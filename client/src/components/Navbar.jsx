import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate('/login');
  }

  function closeMenu() {
    setOpen(false);
  }

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo" onClick={closeMenu}>
        BookBazaar
      </NavLink>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>

      <div className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/browse" onClick={closeMenu}>Browse</NavLink>

        {user && (
          <>
            <NavLink to="/wishlist" onClick={closeMenu}>Wishlist</NavLink>
            <NavLink to="/cart" onClick={closeMenu}>Cart</NavLink>
            <NavLink to="/orders" onClick={closeMenu}>Orders</NavLink>
            <NavLink to="/my-listings" onClick={closeMenu}>My Listings</NavLink>
            <NavLink to="/messages" onClick={closeMenu}>Messages</NavLink>
            <NavLink to="/profile" onClick={closeMenu}>Profile</NavLink>
          </>
        )}

        {user && user.role === 'admin' && (
          <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
        )}

        {!user && (
          <>
            <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
            <NavLink to="/register" onClick={closeMenu}>Register</NavLink>
          </>
        )}

        {user && (
          <button className="btn btn-light" onClick={handleLogout}>
            Logout ({user.name})
          </button>
        )}
      </div>
    </nav>
  );
}