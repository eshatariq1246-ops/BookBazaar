import { Link } from 'react-router';
import LoginForm from '../components/LoginForm.jsx';

function Login() {
  return (
    <div className="page">
      <LoginForm />
      <p className="center">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </div>
  );
}

export default Login;