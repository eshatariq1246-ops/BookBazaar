import { Navigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}