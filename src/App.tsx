import { useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';

export default function App() {
  const [search, setSearch] = useState('');
  const isHome = useLocation().pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-bg-dark text-ink">
      <header className="bg-bg-dark px-6 py-2 flex flex-col md:flex-row items-center justify-between gap-3 shadow-[0_4px_14px_rgba(160,156,176,0.25)]">
        <Link to="/" className="inline-block shrink-0">
          <img
            src="/fireworks-logo.png"
            alt="Fireworks"
            className="h-44 w-72 rounded-full object-cover [mask-image:radial-gradient(ellipse_62%_48%_at_center,black_68%,transparent_98%)]"
          />
        </Link>

        <div className="w-full md:w-64">
          {isHome && (
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title..."
              aria-label="Search movies by title"
              className="w-full rounded-lg bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted-purple border border-white/10 focus:outline-none focus:border-dark-red focus:shadow-[0_0_12px_rgba(164,74,63,0.65)] transition"
            />
          )}
        </div>
      </header>

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home search={search} />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
        </Routes>
      </div>

      <footer className="bg-bg-dark text-center p-4 font-display text-lg text-muted-purple shadow-[0_-4px_14px_rgba(160,156,176,0.25)]">
        <p>&copy; 2026 Fireworks</p>
      </footer>
    </div>
  );
}
