const API_KEY = '999f7be5';
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMovieByTitle = async (title) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(title)}&plot=full`);
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  if (data.Response === 'False') throw new Error(data.Error || 'Movie not found');
  return data;
};

export const fetchMovieById = async (imdbID) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  if (data.Response === 'False') throw new Error(data.Error || 'Movie not found');
  return data;
};

export const searchMovies = async (query, page = 1) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}&type=movie`);
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  if (data.Response === 'False') throw new Error(data.Error || 'No results found');
  return data;
};
