import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { authActions } from '../store';
import { useToast } from '../hooks/useToast';

export default function CurrentlyWatching() {
  const { currentUser } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const list = currentUser?.currentlyWatching || [];

  const handleRemove = (e, movie) => {
    e.stopPropagation();
    dispatch(authActions.toggleCurrentlyWatching(movie));
    toast('Removed from Currently Watching');
  };

  if (!currentUser) return null;

  return (
    <div>
      {list.length === 0 ? (
        <div className="empty-watching">
          <div style={{ fontSize: '2rem', marginBottom: 10 }}>🎬</div>
          <div>No movies in your queue yet</div>
          <div style={{ fontSize: '0.8rem', marginTop: 6, color: 'var(--text-muted)' }}>
            Click "+ Watching" on any movie to add it here
          </div>
        </div>
      ) : (
        <div className="watching-row">
          {list.map(movie => {
            const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;
            return (
              <div
                key={movie.imdbID}
                className="watching-card"
                onClick={() => navigate(`/movie/${movie.imdbID}`)}
              >
                <div className="watching-card-poster">
                  {poster
                    ? <img src={poster} alt={movie.Title} loading="lazy" />
                    : (
                      <div style={{
                        width: '100%', height: '100%', background: 'var(--bg-surface)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '2rem'
                      }}>🎬</div>
                    )
                  }
                  <div className="watching-progress">
                    <div
                      className="watching-progress-fill"
                      style={{ width: `${Math.floor(Math.random() * 70) + 15}%` }}
                    />
                  </div>
                </div>
                <div className="watching-card-body">
                  <div className="watching-card-title">{movie.Title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{movie.Year}</div>
                </div>
                <button
                  className="watching-remove"
                  onClick={e => handleRemove(e, movie)}
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
