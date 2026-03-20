import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

const TABS = [
  { id: 'watchlist', label: '♡ Watchlist' },
  { id: 'watching', label: '▶ Currently Watching' },
  { id: 'watched', label: '✓ Watched' },
];

export default function WatchlistPage() {
  const { currentUser } = useSelector(s => s.auth);
  const [tab, setTab] = useState('watchlist');

  if (!currentUser) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state" style={{ paddingTop: 80 }}>
            <div className="empty-state-icon">🔐</div>
            <h3>Login Required</h3>
            <p>Please log in to manage your watchlist and track movies.</p>
            <Link to="/login" className="btn btn-primary">Login</Link>
          </div>
        </div>
      </div>
    );
  }

  const lists = {
    watchlist: currentUser.watchlist || [],
    watching: currentUser.currentlyWatching || [],
    watched: currentUser.watched || [],
  };

  const currentList = lists[tab];

  const emptyMessages = {
    watchlist: { icon: '♡', title: 'Watchlist is empty', desc: 'Add movies to your watchlist by clicking the heart icon on any movie.' },
    watching: { icon: '▶', title: 'Not watching anything', desc: 'Click "+ Currently Watching" on any movie to track your progress.' },
    watched: { icon: '✓', title: 'No watched movies', desc: 'Mark movies as watched to build your history.' },
  };

  return (
    <div className="page-wrapper">
      <div className="library-hero">
        <div className="library-hero-title">{currentUser.name}'s <span style={{ color: 'var(--amber)' }}>Lists</span></div>
        <div className="library-hero-subtitle" style={{ display: 'flex', gap: 24, marginTop: 12, flexWrap: 'wrap' }}>
          <span>♡ {lists.watchlist.length} in watchlist</span>
          <span>▶ {lists.watching.length} watching</span>
          <span>✓ {lists.watched.length} watched</span>
        </div>
      </div>

      <div className="container">
        <div className="watchlist-tabs" style={{ marginTop: 28 }}>
          {TABS.map(t => (
            <button
              key={t.id}
              className={`watchlist-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
              <span style={{
                marginLeft: 8,
                background: tab === t.id ? 'var(--amber)' : 'var(--bg-elevated)',
                color: tab === t.id ? '#000' : 'var(--text-muted)',
                borderRadius: '30px',
                padding: '1px 8px',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}>
                {lists[t.id].length}
              </span>
            </button>
          ))}
        </div>

        {currentList.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">{emptyMessages[tab].icon}</div>
            <h3>{emptyMessages[tab].title}</h3>
            <p>{emptyMessages[tab].desc}</p>
            <Link to="/library" className="btn btn-primary">Browse Library</Link>
          </div>
        ) : (
          <div className="movies-grid" style={{ marginBottom: 48 }}>
            {currentList.map(m => (
              <MovieCard
                key={m.imdbID}
                movie={m}
                showBadge={tab === 'watching' ? 'watching' : tab === 'watched' ? 'watched' : null}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
