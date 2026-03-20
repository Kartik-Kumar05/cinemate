import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { moviesActions } from '../store';
import { fetchMovieByTitle } from '../utils/api';
import { MOVIE_DATABASE, CAROUSEL_MOVIES } from '../data/movies';
import Carousel from '../components/Carousel';
import MovieCard from '../components/MovieCard';
import CurrentlyWatching from '../components/CurrentlyWatching';
import FilterBar from '../components/FilterBar';

// Fetch with retry
async function safeFetch(title) {
  try { return await fetchMovieByTitle(title); }
  catch { return null; }
}

export default function HomePage() {
  const dispatch = useDispatch();
  const { library, carousel, loading, carouselLoading, filters } = useSelector(s => s.movies);
  const { currentUser } = useSelector(s => s.auth);
  const [page, setPage] = useState(1);
  const BATCH = 20;

  // Fetch carousel movies on mount
  useEffect(() => {
    if (carousel.length > 0) return;
    dispatch(moviesActions.setCarouselLoading(true));
    Promise.allSettled(CAROUSEL_MOVIES.slice(0, 8).map(safeFetch))
      .then(results => {
        const movies = results
          .filter(r => r.status === 'fulfilled' && r.value)
          .map(r => r.value);
        dispatch(moviesActions.setCarousel(movies));
        dispatch(moviesActions.setCarouselLoading(false));
      });
  }, []);

  // Fetch library in batches
  useEffect(() => {
    if (library.length >= MOVIE_DATABASE.length) return;
    dispatch(moviesActions.setLoading(true));
    const start = 0;
    const batch = MOVIE_DATABASE.slice(start, BATCH);
    Promise.allSettled(batch.map(safeFetch)).then(results => {
      const movies = results
        .filter(r => r.status === 'fulfilled' && r.value)
        .map(r => r.value);
      dispatch(moviesActions.setLibrary(movies));
      dispatch(moviesActions.setLoading(false));
    });
  }, []);

  // Load more
  const handleLoadMore = () => {
    const nextPage = page + 1;
    const start = nextPage * BATCH - BATCH; // already have first BATCH from init
    // Actually load next batch from database
    const nextStart = library.length;
    const batch = MOVIE_DATABASE.slice(nextStart, nextStart + BATCH);
    if (!batch.length) return;
    dispatch(moviesActions.setLoading(true));
    Promise.allSettled(batch.map(safeFetch)).then(results => {
      const movies = results
        .filter(r => r.status === 'fulfilled' && r.value)
        .map(r => r.value);
      dispatch(moviesActions.setLibrary([...library, ...movies]));
      dispatch(moviesActions.setLoading(false));
      setPage(nextPage);
    });
  };

  // Filter logic
  const filteredLibrary = library.filter(m => {
    if (filters.genre && !(m.Genre || '').includes(filters.genre)) return false;
    if (filters.language && !(m.Language || '').toLowerCase().includes(filters.language.toLowerCase())) return false;
    if (filters.year && m.Year !== filters.year) return false;
    return true;
  });

  const hasMoreToLoad = library.length < MOVIE_DATABASE.length;

  return (
    <div className="page-wrapper">
      <FilterBar />

      <div className="container">
        {/* ── CAROUSEL ── */}
        <div className="section">
          {carouselLoading ? (
            <div className="carousel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)' }}>
              <div style={{ textAlign: 'center' }}>
                <div className="loading-spinner" style={{ margin: '0 auto 12px' }} />
                <div className="loading-text">Loading featured movies...</div>
              </div>
            </div>
          ) : (
            <Carousel movies={carousel} />
          )}
        </div>

        {/* ── CURRENTLY WATCHING ── */}
        {currentUser && (
          <div className="section" style={{ paddingTop: 0 }}>
            <div className="section-header">
              <h2 className="section-title">Currently <span>Watching</span></h2>
              <Link to="/watchlist" className="section-link">View all →</Link>
            </div>
            <CurrentlyWatching />
          </div>
        )}

        {/* ── MOVIE LIBRARY ── */}
        <div className="section" style={{ paddingTop: currentUser ? 0 : undefined }}>
          <div className="section-header">
            <h2 className="section-title">
              {filters.genre || filters.language || filters.year
                ? <>Filtered <span>Results</span></>
                : <>Movie <span>Library</span></>
              }
            </h2>
            {filteredLibrary.length > 0 && (
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                {filteredLibrary.length} film{filteredLibrary.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          {loading && library.length === 0 ? (
            <div>
              <div className="movies-grid">
                {Array.from({ length: 12 }).map((_, i) => (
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
                <div className="loading-text">Fetching movies from OMDB API...</div>
              </div>
            </div>
          ) : filteredLibrary.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No movies found</h3>
              <p>Try adjusting your filters or clearing them to see all movies.</p>
            </div>
          ) : (
            <>
              <div className="movies-grid">
                {filteredLibrary.map(m => (
                  <MovieCard key={m.imdbID} movie={m} />
                ))}
              </div>

              {hasMoreToLoad && !filters.genre && !filters.language && !filters.year && (
                <div style={{ textAlign: 'center', marginTop: 36 }}>
                  <button
                    className="btn btn-secondary"
                    onClick={handleLoadMore}
                    disabled={loading}
                  >
                    {loading ? (
                      <><span className="loading-spinner-sm" /> Loading...</>
                    ) : (
                      `Load More (${MOVIE_DATABASE.length - library.length} remaining)`
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-brand">Cine<span>Mate</span></div>
        <div>Powered by OMDB API • {new Date().getFullYear()}</div>
      </footer>
    </div>
  );
}
