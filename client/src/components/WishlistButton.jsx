import { useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';

export default function WishlistButton({ saved, onToggle }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleClick() {
    if (!user) {
      navigate('/login');
      return;
    }
    onToggle();
  }

  return (
    <button className="btn btn-light" type="button" onClick={handleClick}>
      {saved ? 'Saved (remove)' : 'Save to wishlist'}
    </button>
  );
}