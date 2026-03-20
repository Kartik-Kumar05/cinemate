# 🎬 CineMate — Movie Library App

A full-featured React movie library powered by the OMDB API. Track, discover, and manage your personal watchlist.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# 1. Clone or unzip the project
cd cinemate

# 2. Install dependencies
npm install

# 3. Start the development server
npm start

# App opens at http://localhost:3000
```

### Build for Production
```bash
npm run build
```

---

## ✨ Features

### 🏠 Home Page
- **Auto-rotating Carousel** — 10 featured films fetched live from OMDB, cycling every 6s
- **Currently Watching** — personalized section showing movies in your active queue
- **Movie Library** — first 20 movies fetched immediately, load more on demand (100 total)
- **Filter Bar** — filter by Genre, Language, and Year at the top of every page

### 🎬 Movie Library
- 100 curated movies fetched live from OMDB API (no pre-stored data)
- Grid layout with poster, title, year, IMDb rating
- Hover overlay for quick "Details" and "+ Watching" actions
- Heart icon to add/remove from watchlist

### 🔍 Search
- Real-time search via OMDB API (searches entire OMDB database)
- Results displayed in responsive grid

### 🎞 Movie Detail Page
- Full-resolution backdrop blur hero
- Complete movie info: plot, cast, crew, runtime, box office, ratings
- Critic ratings from IMDb, Rotten Tomatoes, Metacritic
- User star rating (1–5 stars)
- Watchlist / Currently Watching / Watched toggle buttons

### 👤 User Accounts
- **Register / Login / Logout** (stored in localStorage — simulated database)
- **Demo account**: `demo@cinemate.com` / `demo123`
- **Settings**: update name, email, change password
- **Stats**: view watchlist count, watched count, ratings

### 📋 Watchlist
- Three tabs: Watchlist, Currently Watching, Watched
- Empty states with helpful prompts

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + React Router v6 |
| State Management | Redux Toolkit |
| Styling | Custom CSS (zero external UI libraries) |
| API | [OMDB API](https://www.omdbapi.com/) |
| Auth/DB | localStorage (simulated session + user DB) |
| Build Tool | Create React App |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Responsive navigation with search
│   ├── FilterBar.jsx       # Genre / Language / Year filters
│   ├── MovieCard.jsx       # Movie grid card with actions
│   ├── Carousel.jsx        # Auto-rotating hero carousel
│   └── CurrentlyWatching.jsx  # Horizontal scroll watching row
├── pages/
│   ├── HomePage.jsx        # Main home with carousel + library
│   ├── LibraryPage.jsx     # Full 100-movie library
│   ├── MovieDetailPage.jsx # Individual movie details
│   ├── SearchPage.jsx      # Search results
│   ├── WatchlistPage.jsx   # User lists (watchlist/watching/watched)
│   ├── LoginPage.jsx       # Login form
│   ├── RegisterPage.jsx    # Registration form
│   └── AccountPage.jsx     # Profile + settings + stats
├── store/
│   └── index.js            # Redux store (auth + movies slices)
├── hooks/
│   └── useToast.js         # Toast notification context
├── utils/
│   └── api.js              # OMDB API helper functions
├── data/
│   └── movies.js           # 100 curated movie titles
└── styles/
    └── main.css            # Full custom CSS design system (~900 lines)
```

---

## 🎨 Design System

CineMate uses a fully custom CSS design system with:
- **Dark luxury theme**: near-black backgrounds with amber (#f5a623) accents
- **Typography**: Playfair Display (display) + DM Sans (body)
- **CSS Variables** for consistent theming
- **Responsive**: mobile-first, works at 320px–4K
- **Animations**: skeleton loaders, carousel transitions, hover effects, toast notifications
- **No Tailwind, no Bootstrap** — 100% hand-written CSS

---

## 🔑 API Details

- **API Key**: `999f7be5`
- **Endpoints used**:
  - `?t=<title>&plot=full` — fetch by title
  - `?i=<imdbID>&plot=full` — fetch by IMDb ID
  - `?s=<query>&type=movie` — search movies

---

## 📋 Assignment Checklist

| Requirement | Status |
|-------------|--------|
| React (web version) | ✅ |
| Redux Toolkit state management | ✅ 10pts |
| Custom CSS (hand-written, responsive, functional) | ✅ +20pts |
| Loading states & error handling | ✅ +10pts |
| OMDB API integration | ✅ |
| 100-movie database (API-fetched, not stored) | ✅ 10pts |
| User session / login / logout | ✅ 10pts |
| Home screen with carousel | ✅ 30pts |
| Currently Watching section | ✅ (part of above) |
| Individual movie detail page | ✅ 10pts |
| Filter by name/genre/language | ✅ 10pts |
| User account / settings | ✅ 10pts |

---

## 📸 Running Demo

1. Start the app: `npm start`
2. Login with `demo@cinemate.com` / `demo123`
3. Browse the homepage — carousel loads 8 featured films
4. Click any movie to see its detail page
5. Add movies to watchlist using the ♡ heart icon
6. Click "+ Currently Watching" to add to your queue
7. Visit `/watchlist` to manage all your lists
8. Search any movie from the navbar search bar
9. Use the filter bar to filter by genre, language, or year
10. Visit `/account` to update profile or change password

---

## 🌐 Deployment

Deploy to Vercel, Netlify, or GitHub Pages:

```bash
npm run build
# Deploy the /build folder
```

For Vercel:
```bash
npx vercel --prod
```

---

*Built with ❤️ using React + Redux + OMDB API*
