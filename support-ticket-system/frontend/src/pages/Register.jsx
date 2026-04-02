import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('CUSTOMER');
  
  const { register, isAuthenticated, role: userRole, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      if (userRole === 'AGENT') {
        navigate('/agent-dashboard');
      } else {
        navigate('/customer-dashboard');
      }
    }
  }, [isAuthenticated, userRole, navigate]);

  useEffect(() => {
    return () => clearError();
  }, []); // eslint-disable-line

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(name, email, password, role);
  };

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <div className="auth-head">
          <p className="auth-kicker">Support Ticket System</p>
          <h2>Create your account</h2>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert--error">
              <p>{error}</p>
            </div>
          )}
          <div className="field-grid">
            <label htmlFor="name" className="field-label">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="field-input"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label htmlFor="email-address" className="field-label">Email address</label>
            <input
              id="email-address"
              name="email"
              type="email"
              required
              className="field-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="password" className="field-label">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="field-input"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <label htmlFor="role" className="field-label">Role</label>
            <select
              id="role"
              name="role"
              className="field-input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="CUSTOMER">Customer</option>
              <option value="AGENT">Agent</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="btn btn--primary btn--full">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <div className="auth-foot">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="auth-link">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
