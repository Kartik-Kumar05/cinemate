import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../utils/api';
import MovieCard from '../components/MovieCard';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError(null);
    setResults([]);
    searchMovies(query)
      .then(data => {
        setResults(data.Search || []);
        setTotal(parseInt(data.totalResults) || 0);
        setLoading(false);
      })
      .catch(e => {
        setError(e.message);
        setLoading(false);
      });
  }, [query]);

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="search-header">
          <div className="search-query-text">
            Results for "<span style={{ color: 'var(--amber)' }}>{query}</span>"
          </div>
          {!loading && !error && (
            <div className="search-count">
              {results.length > 0 ? `Found ${total} movies` : 'No results'}
            </div>
          )}
        </div>

        {loading && (
          <div className="loading-screen">
            <div className="loading-spinner" />
            <div className="loading-text">Searching OMDB database...</div>
          </div>
        )}

        {error && (
          <div>
            <div className="error-box">
              <span className="error-icon">⚠</span>
              <div>
                <strong>Search failed</strong>
                <div style={{ marginTop: 4 }}>{error}</div>
              </div>
            </div>
            <div className="empty-state" style={{ paddingTop: 32 }}>
              <div className="empty-state-icon">🔍</div>
              <h3>No results found</h3>
              <p>Try a different search term or check the spelling.</p>
            </div>
          </div>
        )}

        {!loading && !error && results.length > 0 && (
          <div className="movies-grid">
            {results.map(m => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
