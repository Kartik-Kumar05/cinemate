import { configureStore, createSlice } from '@reduxjs/toolkit';

// ─── Auth Slice ───────────────────────────────────────────────────────────────
const loadUsers = () => {
  try { return JSON.parse(localStorage.getItem('cinemate_users')) || []; }
  catch { return []; }
};
const saveUsers = (users) => localStorage.setItem('cinemate_users', JSON.stringify(users));

const loadSession = () => {
  try { return JSON.parse(localStorage.getItem('cinemate_session')) || null; }
  catch { return null; }
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    currentUser: loadSession(),
    users: loadUsers(),
    error: null,
  },
  reducers: {
    register(state, { payload: { name, email, password } }) {
      if (state.users.find(u => u.email === email)) {
        state.error = 'Email already registered.';
        return;
      }
      const user = {
        id: Date.now().toString(),
        name, email, password,
        watchlist: [], watched: [], currentlyWatching: [], ratings: {},
        createdAt: new Date().toISOString(),
      };
      state.users.push(user);
      state.currentUser = user;
      state.error = null;
      saveUsers(state.users);
      localStorage.setItem('cinemate_session', JSON.stringify(user));
    },
    login(state, { payload: { email, password } }) {
      const user = state.users.find(u => u.email === email && u.password === password);
      if (!user) { state.error = 'Invalid email or password.'; return; }
      state.currentUser = user;
      state.error = null;
      localStorage.setItem('cinemate_session', JSON.stringify(user));
    },
    logout(state) {
      state.currentUser = null;
      localStorage.removeItem('cinemate_session');
    },
    updateProfile(state, { payload }) {
      const idx = state.users.findIndex(u => u.id === state.currentUser.id);
      if (idx === -1) return;
      state.users[idx] = { ...state.users[idx], ...payload };
      state.currentUser = state.users[idx];
      saveUsers(state.users);
      localStorage.setItem('cinemate_session', JSON.stringify(state.currentUser));
    },
    clearError(state) { state.error = null; },

    // Watchlist actions
    toggleWatchlist(state, { payload: movie }) {
      const idx = state.users.findIndex(u => u.id === state.currentUser.id);
      if (idx === -1) return;
      const list = state.users[idx].watchlist;
      const exists = list.findIndex(m => m.imdbID === movie.imdbID);
      if (exists > -1) list.splice(exists, 1);
      else list.push(movie);
      state.currentUser = state.users[idx];
      saveUsers(state.users);
      localStorage.setItem('cinemate_session', JSON.stringify(state.currentUser));
    },
    toggleWatched(state, { payload: movie }) {
      const idx = state.users.findIndex(u => u.id === state.currentUser.id);
      if (idx === -1) return;
      const list = state.users[idx].watched;
      const exists = list.findIndex(m => m.imdbID === movie.imdbID);
      if (exists > -1) list.splice(exists, 1);
      else list.push(movie);
      state.currentUser = state.users[idx];
      saveUsers(state.users);
      localStorage.setItem('cinemate_session', JSON.stringify(state.currentUser));
    },
    toggleCurrentlyWatching(state, { payload: movie }) {
      const idx = state.users.findIndex(u => u.id === state.currentUser.id);
      if (idx === -1) return;
      const list = state.users[idx].currentlyWatching;
      const exists = list.findIndex(m => m.imdbID === movie.imdbID);
      if (exists > -1) list.splice(exists, 1);
      else list.push(movie);
      state.currentUser = state.users[idx];
      saveUsers(state.users);
      localStorage.setItem('cinemate_session', JSON.stringify(state.currentUser));
    },
    rateMovie(state, { payload: { imdbID, rating } }) {
      const idx = state.users.findIndex(u => u.id === state.currentUser.id);
      if (idx === -1) return;
      state.users[idx].ratings[imdbID] = rating;
      state.currentUser = state.users[idx];
      saveUsers(state.users);
      localStorage.setItem('cinemate_session', JSON.stringify(state.currentUser));
    },
  },
});

// ─── Movies Slice ─────────────────────────────────────────────────────────────
const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    library: [],       // all 100 fetched movies
    carousel: [],      // carousel movies
    searchResults: [],
    loading: false,
    carouselLoading: false,
    searchLoading: false,
    error: null,
    searchError: null,
    filters: { query: '', genre: '', language: '', year: '' },
    currentMovie: null,
    currentMovieLoading: false,
    currentMovieError: null,
  },
  reducers: {
    setLibrary(state, { payload }) { state.library = payload; },
    setCarousel(state, { payload }) { state.carousel = payload; },
    setLoading(state, { payload }) { state.loading = payload; },
    setCarouselLoading(state, { payload }) { state.carouselLoading = payload; },
    setError(state, { payload }) { state.error = payload; },
    setSearchResults(state, { payload }) { state.searchResults = payload; },
    setSearchLoading(state, { payload }) { state.searchLoading = payload; },
    setSearchError(state, { payload }) { state.searchError = payload; },
    setFilters(state, { payload }) { state.filters = { ...state.filters, ...payload }; },
    setCurrentMovie(state, { payload }) { state.currentMovie = payload; },
    setCurrentMovieLoading(state, { payload }) { state.currentMovieLoading = payload; },
    setCurrentMovieError(state, { payload }) { state.currentMovieError = payload; },
  },
});

export const authActions = authSlice.actions;
export const moviesActions = moviesSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    movies: moviesSlice.reducer,
  },
});
