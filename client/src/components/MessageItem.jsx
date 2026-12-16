function MessageItem({ message, onMarkRead }) {
  const bookTitle = message.book ? message.book.title : 'Deleted book';
  const senderName = message.sender ? message.sender.name : 'Unknown user';
  const senderEmail = message.sender ? message.sender.email : '';

  return (
    <div className="card" style={{ marginBottom: '12px', textAlign: 'left' }}>
      <p>
        <strong>From:</strong> {senderName} {senderEmail && `(${senderEmail})`}
      </p>
      <p>
        <strong>Book:</strong> {bookTitle}
      </p>
      <p>{message.text}</p>
      <p style={{ fontSize: '0.85rem' }}>
        {new Date(message.createdAt).toLocaleString()} -{' '}
        {message.read ? 'Read' : 'Unread'}
      </p>

      {!message.read && (
        <button className="btn-light" onClick={() => onMarkRead(message._id)}>
          Mark as read
        </button>
      )}
    </div>
  );
}

export default MessageItem;