import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMovieById } from '../utils/api';
import { authActions } from '../store';
import { useToast } from '../hooks/useToast';

function StarRating({ rating, onRate }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-rating" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      {[1,2,3,4,5].map(n => (
        <button
          key={n}
          className={`star-btn ${n <= (hovered || rating) ? 'filled' : ''}`}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '1.4rem', padding: '2px',
            color: n <= (hovered || rating) ? 'var(--amber)' : 'var(--text-muted)',
            transition: 'var(--transition)',
          }}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onRate(n)}
        >
          ★
        </button>
      ))}
      {rating > 0 && (
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: 6 }}>
          Your rating: {rating}/5
        </span>
      )}
    </div>
  );
}

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const { currentUser } = useSelector(s => s.auth);

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchMovieById(id)
      .then(m => { setMovie(m); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [id]);

  if (loading) return (
    <div className="page-wrapper">
      <div className="loading-screen">
        <div className="loading-spinner" />
        <div className="loading-text">Loading movie details...</div>
      </div>
    </div>
  );

  if (error) return (
    <div className="page-wrapper">
      <div className="container" style={{ paddingTop: 48 }}>
        <div className="error-box">
          <span className="error-icon">⚠</span>
          <div>
            <strong>Failed to load movie</strong>
            <div style={{ marginTop: 4 }}>{error}</div>
          </div>
        </div>
        <button className="btn btn-secondary" style={{ marginTop: 20 }} onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>
    </div>
  );

  if (!movie) return null;

  const inWatchlist = currentUser?.watchlist?.some(m => m.imdbID === movie.imdbID);
  const inWatching = currentUser?.currentlyWatching?.some(m => m.imdbID === movie.imdbID);
  const inWatched = currentUser?.watched?.some(m => m.imdbID === movie.imdbID);
  const userRating = currentUser?.ratings?.[movie.imdbID] || 0;

  const handleWatchlist = () => {
    if (!currentUser) { toast('Please login first', 'error'); return; }
    dispatch(authActions.toggleWatchlist(movie));
    toast(inWatchlist ? 'Removed from watchlist' : 'Added to watchlist ♥');
  };

  const handleWatching = () => {
    if (!currentUser) { toast('Please login first', 'error'); return; }
    dispatch(authActions.toggleCurrentlyWatching(movie));
    toast(inWatching ? 'Removed from Currently Watching' : 'Added to Currently Watching');
  };

  const handleWatched = () => {
    if (!currentUser) { toast('Please login first', 'error'); return; }
    dispatch(authActions.toggleWatched(movie));
    toast(inWatched ? 'Removed from Watched' : 'Marked as Watched ✓');
  };

  const handleRate = (n) => {
    if (!currentUser) { toast('Please login to rate', 'error'); return; }
    dispatch(authActions.rateMovie({ imdbID: movie.imdbID, rating: n }));
    toast(`Rated ${n}/5 stars!`);
  };

  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;
  const genres = movie.Genre && movie.Genre !== 'N/A' ? movie.Genre.split(', ') : [];
  const langs = movie.Language && movie.Language !== 'N/A' ? movie.Language.split(', ') : [];

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <div className="movie-detail-hero">
        <div
          className="movie-detail-backdrop"
          style={{
            backgroundImage: poster
              ? `url(${poster})`
              : 'linear-gradient(135deg, #1a1a2e, #16213e)',
          }}
        />
        <div className="movie-detail-content">
          <div className="movie-detail-poster">
            {poster
              ? <img src={poster} alt={movie.Title} />
              : (
                <div style={{
                  aspectRatio: '2/3', background: 'var(--bg-elevated)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '4rem'
                }}>🎬</div>
              )
            }
          </div>

          <div className="movie-detail-info">
            <div style={{ marginBottom: 12 }}>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => navigate(-1)}
                style={{ marginBottom: 16 }}
              >
                ← Back
              </button>
            </div>

            <h1 className="movie-detail-title">{movie.Title}</h1>

            {/* Tags */}
            <div className="movie-detail-tags">
              {genres.map(g => <span key={g} className="tag tag-genre">{g}</span>)}
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <span className="tag tag-rating">⭐ {movie.imdbRating} IMDb</span>
              )}
              {langs.slice(0, 2).map(l => <span key={l} className="tag tag-lang">{l}</span>)}
              {movie.Rated && movie.Rated !== 'N/A' && (
                <span className="tag tag-genre">{movie.Rated}</span>
              )}
            </div>

            {/* Stats */}
            <div className="movie-detail-stats">
              {movie.Year && <div className="stat-item"><div className="stat-label">Year</div><div className="stat-value">{movie.Year}</div></div>}
              {movie.Runtime && movie.Runtime !== 'N/A' && <div className="stat-item"><div className="stat-label">Runtime</div><div className="stat-value">{movie.Runtime}</div></div>}
              {movie.imdbRating && movie.imdbRating !== 'N/A' && <div className="stat-item"><div className="stat-label">IMDb Rating</div><div className="stat-value">⭐ {movie.imdbRating}/10</div></div>}
              {movie.imdbVotes && movie.imdbVotes !== 'N/A' && <div className="stat-item"><div className="stat-label">Votes</div><div className="stat-value">{movie.imdbVotes}</div></div>}
              {movie.BoxOffice && movie.BoxOffice !== 'N/A' && <div className="stat-item"><div className="stat-label">Box Office</div><div className="stat-value">{movie.BoxOffice}</div></div>}
            </div>

            {movie.Plot && movie.Plot !== 'N/A' && (
              <p className="movie-detail-plot">{movie.Plot}</p>
            )}

            <div className="movie-detail-actions">
              <button className="btn btn-primary" onClick={() => window.open(`https://www.imdb.com/title/${movie.imdbID}`, '_blank')}>
                ▶ View on IMDb
              </button>
              <button className={`btn btn-watchlist ${inWatchlist ? 'active' : ''}`} onClick={handleWatchlist}>
                {inWatchlist ? '♥ In Watchlist' : '♡ Watchlist'}
              </button>
              <button className={`btn btn-watching ${inWatching ? 'active' : ''}`} onClick={handleWatching}>
                {inWatching ? '✓ Watching' : '+ Currently Watching'}
              </button>
              <button className={`btn ${inWatched ? 'btn-secondary' : 'btn-ghost'}`} onClick={handleWatched}>
                {inWatched ? '✓ Watched' : 'Mark Watched'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container">
        <div className="movie-detail-body">

          {/* User Rating */}
          {currentUser && (
            <div className="movie-detail-section">
              <div className="detail-section-title">Your Rating</div>
              <StarRating rating={userRating} onRate={handleRate} />
            </div>
          )}

          {/* Cast & Crew */}
          <div className="movie-detail-section">
            <div className="detail-section-title">Cast & Crew</div>
            <div className="detail-credits">
              {movie.Director && movie.Director !== 'N/A' && (
                <div className="credit-item">
                  <div className="credit-role">Director</div>
                  <div className="credit-name">{movie.Director}</div>
                </div>
              )}
              {movie.Writer && movie.Writer !== 'N/A' && (
                <div className="credit-item">
                  <div className="credit-role">Writer</div>
                  <div className="credit-name">{movie.Writer.split(',')[0]}</div>
                </div>
              )}
              {movie.Actors && movie.Actors !== 'N/A' && movie.Actors.split(',').map(a => (
                <div key={a} className="credit-item">
                  <div className="credit-role">Actor</div>
                  <div className="credit-name">{a.trim()}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Ratings */}
          {movie.Ratings && movie.Ratings.length > 0 && (
            <div className="movie-detail-section">
              <div className="detail-section-title">Critic Ratings</div>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                {movie.Ratings.map(r => (
                  <div key={r.Source} className="credit-item" style={{ minWidth: 140 }}>
                    <div className="credit-role">{r.Source}</div>
                    <div className="credit-name" style={{ color: 'var(--amber)', fontWeight: 700 }}>{r.Value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Additional Details */}
          <div className="movie-detail-section">
            <div className="detail-section-title">Details</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
              {[
                ['Country', movie.Country],
                ['Language', movie.Language],
                ['Awards', movie.Awards],
                ['Released', movie.Released],
                ['Production', movie.Production],
              ].filter(([, v]) => v && v !== 'N/A').map(([label, value]) => (
                <div key={label} className="credit-item">
                  <div className="credit-role">{label}</div>
                  <div className="credit-name" style={{ fontSize: '0.82rem' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <footer className="footer">
        <div className="footer-brand">Cine<span>Mate</span></div>
        <div>Powered by OMDB API</div>
      </footer>
    </div>
  );
}
