import { Link } from 'react-router';
import WishlistButton from './WishlistButton.jsx';

export default function BookCard({ book, saved, onToggle }) {
  return (
    <div className="card book-card">
      {book.image ? (
        <img src={book.image} alt={'Cover of ' + book.title} />
      ) : (
        <img alt="No cover available" />
      )}

      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <p>{book.subject} | {book.condition}</p>
      <p className="price">Rs. {book.price}</p>

      <div className="card-buttons">
        <Link className="btn" to={'/books/' + book._id}>
          View
        </Link>
        <WishlistButton saved={saved} onToggle={onToggle} />
      </div>
    </div>
  );
}