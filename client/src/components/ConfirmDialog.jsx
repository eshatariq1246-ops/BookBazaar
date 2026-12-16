export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <p>{message}</p>
        <div className="modal-buttons">
          <button className="btn btn-danger" onClick={onConfirm}>
            Yes, delete
          </button>
          <button className="btn btn-light" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}