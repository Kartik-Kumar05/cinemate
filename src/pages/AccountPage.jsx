import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { authActions } from '../store';
import { useToast } from '../hooks/useToast';

export default function AccountPage() {
  const { currentUser } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const [tab, setTab] = useState('settings');

  const [form, setForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [formError, setFormError] = useState('');
  const [saved, setSaved] = useState(false);

  if (!currentUser) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state" style={{ paddingTop: 80 }}>
            <div className="empty-state-icon">🔐</div>
            <h3>Login Required</h3>
            <p>Please log in to access your account.</p>
            <Link to="/login" className="btn btn-primary">Login</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim()) { setFormError('Name cannot be empty'); return; }
    if (!form.email.trim()) { setFormError('Email cannot be empty'); return; }
    dispatch(authActions.updateProfile({ name: form.name, email: form.email }));
    setSaved(true);
    toast('Profile updated successfully!');
    setTimeout(() => setSaved(false), 2000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setFormError('');
    if (form.currentPassword !== currentUser.password) {
      setFormError('Current password is incorrect'); return;
    }
    if (form.newPassword.length < 6) {
      setFormError('New password must be at least 6 characters'); return;
    }
    if (form.newPassword !== form.confirmPassword) {
      setFormError('Passwords do not match'); return;
    }
    dispatch(authActions.updateProfile({ password: form.newPassword }));
    setForm(f => ({ ...f, currentPassword: '', newPassword: '', confirmPassword: '' }));
    toast('Password changed successfully!');
  };

  const handleLogout = () => {
    dispatch(authActions.logout());
    toast('Logged out');
    navigate('/');
  };

  const watchlist = currentUser.watchlist || [];
  const watching = currentUser.currentlyWatching || [];
  const watched = currentUser.watched || [];
  const ratings = currentUser.ratings || {};

  const TABS = [
    { id: 'settings', label: '⚙ Settings' },
    { id: 'password', label: '🔒 Password' },
    { id: 'stats', label: '📊 Stats' },
  ];

  return (
    <div className="page-wrapper">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-lg">
          {currentUser.name[0].toUpperCase()}
        </div>
        <div className="profile-info">
          <h1>{currentUser.name}</h1>
          <p>{currentUser.email}</p>
          <p style={{ marginTop: 4, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Member since {new Date(currentUser.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
          </p>
        </div>
        <div className="profile-stats">
          <div className="profile-stat">
            <div className="profile-stat-num">{watchlist.length}</div>
            <div className="profile-stat-label">Watchlist</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat-num">{watching.length}</div>
            <div className="profile-stat-label">Watching</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat-num">{watched.length}</div>
            <div className="profile-stat-label">Watched</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat-num">{Object.keys(ratings).length}</div>
            <div className="profile-stat-label">Rated</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`profile-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="container" style={{ maxWidth: 700, padding: '32px clamp(16px, 4vw, 48px)' }}>

        {/* ── SETTINGS TAB ── */}
        {tab === 'settings' && (
          <div>
            <div className="settings-card">
              <div className="settings-card-title">Profile Information</div>
              {formError && (
                <div className="error-box" style={{ marginBottom: 16 }}>
                  <span className="error-icon">⚠</span>
                  {formError}
                </div>
              )}
              <form onSubmit={handleSaveProfile}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    className="form-input"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                  />
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <button type="submit" className="btn btn-primary">
                    {saved ? '✓ Saved!' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>

            <div className="settings-card" style={{ borderColor: 'rgba(239,68,68,0.2)' }}>
              <div className="settings-card-title" style={{ color: '#f87171' }}>Danger Zone</div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 16 }}>
                Log out of your account on this device.
              </p>
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        )}

        {/* ── PASSWORD TAB ── */}
        {tab === 'password' && (
          <div className="settings-card">
            <div className="settings-card-title">Change Password</div>
            {formError && (
              <div className="error-box" style={{ marginBottom: 16 }}>
                <span className="error-icon">⚠</span>
                {formError}
              </div>
            )}
            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label className="form-label">Current Password</label>
                <input
                  type="password"
                  className="form-input"
                  value={form.currentPassword}
                  onChange={e => setForm(f => ({ ...f, currentPassword: e.target.value }))}
                  placeholder="Enter current password"
                />
              </div>
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-input"
                  value={form.newPassword}
                  onChange={e => setForm(f => ({ ...f, newPassword: e.target.value }))}
                  placeholder="Min. 6 characters"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input
                  type="password"
                  className="form-input"
                  value={form.confirmPassword}
                  onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
                  placeholder="Repeat new password"
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: 8 }}>
                Update Password
              </button>
            </form>
          </div>
        )}

        {/* ── STATS TAB ── */}
        {tab === 'stats' && (
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: 16, marginBottom: 24
            }}>
              {[
                { label: 'Movies in Watchlist', value: watchlist.length, icon: '♡', color: '#ef4444' },
                { label: 'Currently Watching', value: watching.length, icon: '▶', color: '#3b82f6' },
                { label: 'Movies Watched', value: watched.length, icon: '✓', color: '#10b981' },
                { label: 'Movies Rated', value: Object.keys(ratings).length, icon: '⭐', color: 'var(--amber)' },
              ].map(stat => (
                <div key={stat.label} className="settings-card" style={{ textAlign: 'center', padding: '24px 16px' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>{stat.icon}</div>
                  <div style={{ fontSize: '2.2rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: stat.color }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {Object.keys(ratings).length > 0 && (
              <div className="settings-card">
                <div className="settings-card-title">Your Ratings</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {Object.entries(ratings).map(([imdbID, rating]) => (
                    <div key={imdbID} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)',
                    }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        IMDb: {imdbID}
                      </span>
                      <span style={{ color: 'var(--amber)', fontWeight: 700 }}>
                        {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: 16 }}>
              <Link to="/watchlist" className="btn btn-secondary">
                View My Lists →
              </Link>
            </div>
          </div>
        )}
      </div>

      <footer className="footer">
        <div className="footer-brand">Cine<span>Mate</span></div>
        <div>Logged in as {currentUser.email}</div>
      </footer>
    </div>
  );
}
