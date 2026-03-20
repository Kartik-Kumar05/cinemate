import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { authActions } from '../store';
import { useToast } from '../hooks/useToast';

export default function Carousel({ movies }) {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const { currentUser } = useSelector(s => s.auth);

  const prev = () => setCurrent(c => (c - 1 + movies.length) % movies.length);
  const next = useCallback(() => setCurrent(c => (c + 1) % movies.length), [movies.length]);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  if (!movies || movies.length === 0) {
    return (
      <div className="carousel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner" />
      </div>
    );
  }

  const movie = movies[current];
  const inWatchlist = currentUser?.watchlist?.some(m => m.imdbID === movie.imdbID);
  const inWatching = currentUser?.currentlyWatching?.some(m => m.imdbID === movie.imdbID);

  const handleWatchlist = () => {
    if (!currentUser) { toast('Please login to use watchlist', 'error'); return; }
    dispatch(authActions.toggleWatchlist(movie));
    toast(inWatchlist ? 'Removed from watchlist' : 'Added to watchlist');
  };

  const handleWatching = () => {
    if (!currentUser) { toast('Please login first', 'error'); return; }
    dispatch(authActions.toggleCurrentlyWatching(movie));
    toast(inWatching ? 'Removed from Currently Watching' : 'Added to Currently Watching');
  };

  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;

  return (
    <div className="carousel">
      <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {movies.map((m, i) => {
          const bg = m.Poster && m.Poster !== 'N/A' ? m.Poster : null;
          return (
            <div key={m.imdbID} className={`carousel-slide ${i === current ? 'active' : ''}`}>
              <div
                className="carousel-bg"
                style={{
                  backgroundImage: bg
                    ? `url(${bg})`
                    : 'linear-gradient(135deg, #1a1a2e, #16213e)',
                }}
              />
              <div className="carousel-overlay" />
              {i === current && (
                <div className="carousel-content">
                  <div className="carousel-badge">⭐ Featured</div>
                  <h2 className="carousel-title">{m.Title}</h2>
                  <div className="carousel-meta">
                    {m.Year && <span className="carousel-meta-item">{m.Year}</span>}
                    {m.Runtime && m.Runtime !== 'N/A' && (
                      <span className="carousel-meta-item">🕐 {m.Runtime}</span>
                    )}
                    {m.Genre && m.Genre !== 'N/A' && (
                      <span className="carousel-meta-item">{m.Genre.split(',')[0]}</span>
                    )}
                    {m.imdbRating && m.imdbRating !== 'N/A' && (
                      <span className="carousel-rating">⭐ {m.imdbRating}</span>
                    )}
                  </div>
                  {m.Plot && m.Plot !== 'N/A' && (
                    <p className="carousel-plot">{m.Plot}</p>
                  )}
                  <div className="carousel-actions">
                    <button className="btn btn-primary" onClick={() => navigate(`/movie/${m.imdbID}`)}>
                      ▶ View Details
                    </button>
                    <button
                      className={`btn btn-watchlist ${inWatchlist ? 'active' : ''}`}
                      onClick={handleWatchlist}
                    >
                      {inWatchlist ? '♥ Saved' : '♡ Watchlist'}
                    </button>
                    <button
                      className={`btn btn-watching ${inWatching ? 'active' : ''}`}
                      onClick={handleWatching}
                    >
                      {inWatching ? '✓ Watching' : '+ Watching'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button className="carousel-nav prev" onClick={prev} aria-label="Previous">‹</button>
      <button className="carousel-nav next" onClick={next} aria-label="Next">›</button>

      <div className="carousel-dots">
        {movies.map((_, i) => (
          <div
            key={i}
            className={`carousel-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}
