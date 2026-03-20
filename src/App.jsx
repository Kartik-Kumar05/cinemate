import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { ToastProvider } from './hooks/useToast';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LibraryPage from './pages/LibraryPage';
import MovieDetailPage from './pages/MovieDetailPage';
import SearchPage from './pages/SearchPage';
import WatchlistPage from './pages/WatchlistPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';

import './styles/main.css';

// Seed demo user on first load
const seedDemo = () => {
  try {
    const users = JSON.parse(localStorage.getItem('cinemate_users')) || [];
    if (!users.find(u => u.email === 'demo@cinemate.com')) {
      users.push({
        id: 'demo',
        name: 'Demo User',
        email: 'demo@cinemate.com',
        password: 'demo123',
        watchlist: [],
        watched: [],
        currentlyWatching: [],
        ratings: {},
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('cinemate_users', JSON.stringify(users));
    }
  } catch {}
};
seedDemo();

export default function App() {
  return (
    <Provider store={store}>
      <ToastProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/movie/:id" element={<MovieDetailPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/watchlist" element={<WatchlistPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/account" element={<AccountPage />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </Provider>
  );
}
