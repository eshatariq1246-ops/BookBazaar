import { Link } from 'react-router';

export default function EmptyState({ message, linkTo, linkText }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
      {linkTo && <Link to={linkTo}>{linkText}</Link>}
    </div>
  );
}