import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { authActions } from '../store';
import { useToast } from '../hooks/useToast';

export default function Navbar() {
  const { currentUser } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setMenuOpen(false);
    }
  };

  const handleLogout = () => {
    dispatch(authActions.logout());
    toast('Logged out successfully');
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navbar-brand">Cine<span>Mate</span></Link>

        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            className="navbar-search-input"
            placeholder="Search movies..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <span className="navbar-search-icon">⌕</span>
        </form>

        <div className="navbar-links">
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/library" className={isActive('/library')}>Library</Link>
          {currentUser && (
            <Link to="/watchlist" className={isActive('/watchlist')}>Watchlist</Link>
          )}
          {currentUser ? (
            <>
              <Link to="/account" className="nav-avatar" title={currentUser.name}>
                {currentUser.name[0].toUpperCase()}
              </Link>
              <button className="nav-btn nav-btn-outline" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn nav-btn-outline">Login</Link>
              <Link to="/register" className="nav-btn nav-btn-filled">Sign Up</Link>
            </>
          )}
        </div>

        <button className="nav-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={`nav-mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          <input
            className="navbar-search-input"
            placeholder="Search movies..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-primary btn-sm">Go</button>
        </form>
        <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/library" className="nav-link" onClick={() => setMenuOpen(false)}>Library</Link>
        {currentUser && (
          <Link to="/watchlist" className="nav-link" onClick={() => setMenuOpen(false)}>Watchlist</Link>
        )}
        {currentUser ? (
          <>
            <Link to="/account" className="nav-link" onClick={() => setMenuOpen(false)}>
              Account ({currentUser.name})
            </Link>
            <button className="btn btn-danger btn-sm" onClick={handleLogout} style={{ marginTop: 4 }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-btn nav-btn-outline" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/register" className="nav-btn nav-btn-filled" onClick={() => setMenuOpen(false)}>Sign Up</Link>
          </>
        )}
      </div>
    </>
  );
}
