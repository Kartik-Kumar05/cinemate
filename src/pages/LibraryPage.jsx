import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { moviesActions } from '../store';
import { fetchMovieByTitle } from '../utils/api';
import { MOVIE_DATABASE } from '../data/movies';
import MovieCard from '../components/MovieCard';
import FilterBar from '../components/FilterBar';

async function safeFetch(title) {
  try { return await fetchMovieByTitle(title); }
  catch { return null; }
}

export default function LibraryPage() {
  const dispatch = useDispatch();
  const { library, loading, filters } = useSelector(s => s.movies);

  useEffect(() => {
    if (library.length >= 20) return;
    dispatch(moviesActions.setLoading(true));
    Promise.allSettled(MOVIE_DATABASE.slice(0, 20).map(safeFetch)).then(results => {
      const movies = results.filter(r => r.status === 'fulfilled' && r.value).map(r => r.value);
      dispatch(moviesActions.setLibrary(movies));
      dispatch(moviesActions.setLoading(false));
      // Load rest in background
      Promise.allSettled(MOVIE_DATABASE.slice(20).map(safeFetch)).then(rest => {
        const moreMovies = rest.filter(r => r.status === 'fulfilled' && r.value).map(r => r.value);
        dispatch(moviesActions.setLibrary([...movies, ...moreMovies]));
      });
    });
  }, []);

  const filteredLibrary = library.filter(m => {
    if (filters.genre && !(m.Genre || '').includes(filters.genre)) return false;
    if (filters.language && !(m.Language || '').toLowerCase().includes(filters.language.toLowerCase())) return false;
    if (filters.year && m.Year !== String(filters.year)) return false;
    return true;
  });

  return (
    <div className="page-wrapper">
      <div className="library-hero">
        <div className="library-hero-title">Movie Library</div>
        <div className="library-hero-subtitle">
          {library.length} movies • curated collection from OMDB API
        </div>
      </div>
      <FilterBar />

      <div className="container section">
        {loading && library.length === 0 ? (
          <div>
            <div className="movies-grid">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton" style={{ aspectRatio: '2/3' }} />
                  <div style={{ padding: '12px 14px' }}>
                    <div className="skeleton" style={{ height: 14, marginBottom: 8 }} />
                    <div className="skeleton" style={{ height: 12, width: '60%' }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="loading-screen" style={{ minHeight: 'auto', paddingTop: 32 }}>
              <div className="loading-spinner" />
              <div className="loading-text">Loading library from OMDB API...</div>
            </div>
          </div>
        ) : filteredLibrary.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🎬</div>
            <h3>No movies match your filters</h3>
            <p>Try adjusting or clearing the filters above.</p>
          </div>
        ) : (
          <>
            {(filters.genre || filters.language || filters.year) && (
              <div style={{ marginBottom: 20, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Showing {filteredLibrary.length} of {library.length} movies
              </div>
            )}
            <div className="movies-grid">
              {filteredLibrary.map(m => <MovieCard key={m.imdbID} movie={m} />)}
            </div>
            {loading && (
              <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <span className="loading-spinner-sm" /> Loading more movies...
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
