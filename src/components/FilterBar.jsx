import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { moviesActions } from '../store';
import { GENRES, LANGUAGES } from '../data/movies';

export default function FilterBar() {
  const dispatch = useDispatch();
  const { filters } = useSelector(s => s.movies);

  const set = (key, val) => dispatch(moviesActions.setFilters({ [key]: val }));

  const hasFilters = filters.genre || filters.language || filters.year;

  return (
    <div className="filter-bar">
      <span className="filter-label">Filter</span>

      <select
        className="filter-select"
        value={filters.genre}
        onChange={e => set('genre', e.target.value)}
      >
        <option value="">All Genres</option>
        {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
      </select>

      <select
        className="filter-select"
        value={filters.language}
        onChange={e => set('language', e.target.value)}
      >
        <option value="">All Languages</option>
        {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
      </select>

      <select
        className="filter-select"
        value={filters.year}
        onChange={e => set('year', e.target.value)}
      >
        <option value="">All Years</option>
        {Array.from({ length: 35 }, (_, i) => 2024 - i).map(y => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      {hasFilters && (
        <button
          className="filter-clear"
          onClick={() => dispatch(moviesActions.setFilters({ genre: '', language: '', year: '' }))}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
