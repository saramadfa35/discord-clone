import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Welcome back!</h2>
        <p>We're so excited to see you again.</p>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })} required />
          <label>Password</label>
          <input type="password" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} required />
          <button type="submit">Log In</button>
        </form>
        <p>Need an account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
}