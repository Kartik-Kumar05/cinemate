import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { authActions } from '../store';
import { useToast } from '../hooks/useToast';

export default function MovieCard({ movie, showBadge }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const { currentUser } = useSelector(s => s.auth);

  if (!movie) return null;

  const inWatchlist = currentUser?.watchlist?.some(m => m.imdbID === movie.imdbID);
  const inWatching = currentUser?.currentlyWatching?.some(m => m.imdbID === movie.imdbID);
  const inWatched = currentUser?.watched?.some(m => m.imdbID === movie.imdbID);

  const handleToggleWatchlist = (e) => {
    e.stopPropagation();
    if (!currentUser) { toast('Please login to use watchlist', 'error'); return; }
    dispatch(authActions.toggleWatchlist(movie));
    toast(inWatchlist ? 'Removed from watchlist' : 'Added to watchlist');
  };

  const handleToggleWatching = (e) => {
    e.stopPropagation();
    if (!currentUser) { toast('Please login first', 'error'); return; }
    dispatch(authActions.toggleCurrentlyWatching(movie));
    toast(inWatching ? 'Removed from Currently Watching' : 'Added to Currently Watching');
  };

  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;
  const rating = movie.imdbRating && movie.imdbRating !== 'N/A' ? movie.imdbRating : null;

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.imdbID}`)}>
      <div className="movie-card-poster">
        {poster
          ? <img src={poster} alt={movie.Title} loading="lazy" />
          : (
            <div className="movie-card-poster-placeholder">
              🎬
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', padding: '0 8px' }}>
                No Poster
              </span>
            </div>
          )
        }

        {/* Badges */}
        {showBadge === 'watching' && inWatching && (
          <span className="card-badge watching">Watching</span>
        )}
        {showBadge === 'watched' && inWatched && (
          <span className="card-badge watched">✓ Watched</span>
        )}

        {/* Heart button */}
        <button
          className={`card-heart ${inWatchlist ? 'in-list' : ''}`}
          onClick={handleToggleWatchlist}
          title={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          {inWatchlist ? '♥' : '♡'}
        </button>

        {/* Overlay */}
        <div className="movie-card-overlay">
          <button className="movie-card-quick-btn primary"
            onClick={e => { e.stopPropagation(); navigate(`/movie/${movie.imdbID}`); }}>
            Details
          </button>
          <button className="movie-card-quick-btn secondary" onClick={handleToggleWatching}>
            {inWatching ? '✓ Watching' : '+ Watching'}
          </button>
        </div>
      </div>
      <div className="movie-card-body">
        <div className="movie-card-title">{movie.Title}</div>
        <div className="movie-card-meta">
          <span className="movie-card-year">{movie.Year}</span>
          {rating && (
            <span className="movie-card-rating">⭐ {rating}</span>
          )}
        </div>
      </div>
    </div>
  );
}
