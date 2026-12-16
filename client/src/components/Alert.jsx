export default function Alert({ type, message }) {
  if (!message) return null;

  return (
    <p className={type === 'error' ? 'error-box' : 'success-box'}>
      {message}
    </p>
  );
}