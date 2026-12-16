import { Link } from 'react-router';

export default function ListingRow({ book, onDelete }) {
  return (
    <div className="listing-row">
      {book.image ? (
        <img src={book.image} alt={'Cover of ' + book.title} />
      ) : (
        <img alt="No cover available" />
      )}

      <div className="listing-info">
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
        <p>
          Rs. {book.price} | {book.condition} | {book.subject}
        </p>
      </div>

      <div className="listing-actions">
        <Link className="btn btn-light" to={'/books/edit/' + book._id}>
          Edit
        </Link>
        <button className="btn btn-danger" onClick={() => onDelete(book)}>
          Delete
        </button>
      </div>
    </div>
  );
}