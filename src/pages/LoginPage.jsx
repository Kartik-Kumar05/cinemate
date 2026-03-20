import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { authActions } from '../store';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser, error } = useSelector(s => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (currentUser) navigate('/');
  }, [currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return;
    setSubmitting(true);
    dispatch(authActions.clearError());
    dispatch(authActions.login(form));
    setSubmitting(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-pattern" />
      <div className="auth-card">
        <div className="auth-logo">Cine<span>Mate</span></div>
        <div className="auth-subtitle">Your personal cinema universe</div>

        <div className="auth-title">Welcome back</div>

        {error && (
          <div className="error-box" style={{ marginBottom: 20 }}>
            <span className="error-icon">⚠</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className={`form-input ${error ? 'error' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-input ${error ? 'error' : ''}`}
              placeholder="Enter your password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
            disabled={submitting}
          >
            {submitting ? <><span className="loading-spinner-sm" /> Logging in...</> : 'Login'}
          </button>
        </form>

        <div style={{ margin: '20px 0', borderTop: '1px solid var(--border)' }} />

        <div style={{ background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)', padding: '12px 14px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text-secondary)' }}>Demo Account:</strong><br />
          Email: demo@cinemate.com<br />
          Password: demo123
        </div>

        <div className="auth-footer">
          Don't have an account? <Link to="/register">Sign up free</Link>
        </div>
      </div>
    </div>
  );
}
