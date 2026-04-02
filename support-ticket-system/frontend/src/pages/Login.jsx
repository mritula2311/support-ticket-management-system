import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isAuthenticated, role, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      if (role === 'AGENT') {
        navigate('/agent-dashboard');
      } else {
        navigate('/customer-dashboard');
      }
    }
  }, [isAuthenticated, role, navigate]);

  useEffect(() => {
    return () => clearError();
  }, []); // eslint-disable-line

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <div className="auth-head">
          <p className="auth-kicker">Support Ticket System</p>
          <h2>Sign in to your account</h2>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert--error">
              <p>{error}</p>
            </div>
          )}
          <div className="field-grid">
            <label htmlFor="email-address" className="field-label">
              Email address
            </label>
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

            <label htmlFor="password" className="field-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="field-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className="btn btn--primary btn--full">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <div className="auth-foot">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="auth-link">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
