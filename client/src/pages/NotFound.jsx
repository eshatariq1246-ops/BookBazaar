import { Link } from 'react-router';

function NotFound() {
  return (
    <div className="page center">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/">Go back home</Link>
    </div>
  );
}

export default NotFound;