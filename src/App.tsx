import { useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import About from './pages/About';

const ADMIN_URL = import.meta.env.VITE_ADMIN_LOGIN_URL;

export default function App() {
  const [search, setSearch] = useState('');
  const isHome = useLocation().pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-bg-dark text-ink">
      <header className="sticky top-0 z-10 bg-bg-dark px-6 py-2 flex flex-col lg:flex-row items-center justify-between gap-3 shadow-[0_4px_14px_rgba(160,156,176,0.25)]">
        <Link to="/" className="inline-block shrink-0">
          <img
            src="/fireworks-logo.png"
            alt="Fireworks"
            className="h-32 w-52 rounded-full object-cover [mask-image:radial-gradient(ellipse_62%_48%_at_center,black_68%,transparent_98%)]"
          />
        </Link>

        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-5 w-full lg:w-auto">
          <nav className="flex items-center gap-5 text-sm">
            <Link to="/about" className="text-ink hover:text-accent-gold font-medium transition">
              About
            </Link>
            <span className="text-muted-purple">
              Are you a member?{' '}
              <a
                href={ADMIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-gold font-semibold hover:underline"
              >
                Login
              </a>
            </span>
          </nav>

          {isHome && (
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title..."
              aria-label="Search movies by title"
              className="w-full sm:w-72 rounded-lg bg-surface px-4 py-2.5 text-base text-ink placeholder:text-muted-purple border border-white/10 focus:outline-none focus:border-accent-gold focus:shadow-[0_0_12px_rgba(198,161,91,0.55)] transition"
            />
          )}
        </div>
      </header>

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home search={search} />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>

      <footer className="sticky bottom-0 z-10 bg-bg-dark text-center p-4 text-lg text-muted-purple shadow-[0_-4px_14px_rgba(160,156,176,0.25)]">
        <p>&copy; 2026 Fireworks</p>
      </footer>
    </div>
  );
}
