import { Link } from 'react-router';
import RegisterForm from '../components/RegisterForm.jsx';

function Register() {
  return (
    <div className="page">
      <RegisterForm />
      <p className="center">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;