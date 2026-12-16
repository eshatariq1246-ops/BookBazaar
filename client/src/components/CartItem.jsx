export default function CartItem({ item, onRemove }) {
  return (
    <div className="cart-row">
      {item.image ? (
        <img src={item.image} alt={'Cover of ' + item.title} />
      ) : (
        <img alt="No cover available" />
      )}

      <div className="cart-info">
        <h3>{item.title}</h3>
        <p>by {item.author}</p>
        <p className="price">Rs. {item.price}</p>
      </div>

      <button className="btn btn-danger" onClick={() => onRemove(item)}>
        Remove
      </button>
    </div>
  );
}