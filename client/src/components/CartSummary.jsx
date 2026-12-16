export default function CartSummary({ count, total, children }) {
  return (
    <div className="summary-box">
      <h3>Order summary</h3>
      <p>Books: {count}</p>
      <p className="summary-total">Total: Rs. {total}</p>
      {children}
    </div>
  );
}