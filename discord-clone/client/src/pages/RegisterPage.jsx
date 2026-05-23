import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Register failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Create an account</h2>
        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })} required />
          <label>Email</label>
          <input type="email" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })} required />
          <label>Password</label>
          <input type="password" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} required />
          <button type="submit">Register</button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}