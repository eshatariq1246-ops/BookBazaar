export default function BookDetailsView({ book, children }) {
  return (
    <div className="details">
      {book.image ? (
        <img src={book.image} alt={'Cover of ' + book.title} />
      ) : (
        <img alt="No cover available" />
      )}

      <div className="details-info">
        <h2>{book.title}</h2>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Subject:</strong> {book.subject}</p>
        <p><strong>Condition:</strong> {book.condition}</p>
        <p><strong>Price:</strong> Rs. {book.price}</p>
        <p><strong>Seller:</strong> {book.seller ? book.seller.name : 'Unknown'}</p>
        {book.description && <p>{book.description}</p>}

        <div className="card-buttons">{children}</div>
      </div>
    </div>
  );
}