import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

const API_URL = import.meta.env.VITE_API_HTTPS_URL;

export default function Home({ search }: { search: string }) {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [sortBy, setSortBy] = useState<'abc' | 'rating'>('abc');
    const [activeIndex, setActiveIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        fetch(`${API_URL}/api/movies`)
            .then((res) => res.json())
            .then((list: Movie[]) =>
                Promise.all(list.map((m) => fetch(`${API_URL}/api/movies/${m.id}`).then((r) => r.json())))
            )
            .then(setMovies);
    }, []);

    const numericScore = (m: Movie): number => {
        const reviews = m.criticReviews ?? [];
        if (!reviews.length) return -1;
        return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    };

    const avgScore = (m: Movie) => {
        const score = numericScore(m);
        return score < 0 ? 'No reviews' : `${score.toFixed(1)}/5`;
    };

    const newestMovies = movies.filter((m) => {
        const year = Number(m.releaseDate?.slice(0, 4));
        return year === 2024 || year === 2025;
    });

    useEffect(() => {
        if (newestMovies.length <= 1 || paused) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % newestMovies.length);
        }, 4500);
        return () => clearInterval(timer);
    }, [newestMovies.length, paused]);

    const query = search.trim().toLowerCase();
    const filteredAndSorted = movies
        .filter((m) => (!query ? true : m.title.toLowerCase().includes(query)))
        .sort((a, b) => {
            if (sortBy === 'rating') {
                return numericScore(b) - numericScore(a);
            }
            return a.title.localeCompare(b.title);
        });

    return (
        <main className="max-w-5xl mx-auto px-4 py-8 text-accent-gold space-y-12">
            {/* Large Crossfading NEWEST Spotlight (2024-2025) */}
            {newestMovies.length > 0 && !query && (
                <section>
                    <h2 className="text-[36px] font-bold tracking-wide text-accent-gold text-firework mb-4">
                        Newest
                    </h2>

                    <div
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                        className="relative h-[460px] sm:h-[420px] rounded-xl overflow-hidden bg-bg-dark shadow-[0_0_24px_rgba(160,156,176,0.32)]"
                    >
                        {newestMovies.map((m, idx) => {
                            const isActive = idx === activeIndex % newestMovies.length;
                            return (
                                <Link
                                    key={m.id}
                                    to={`/movies/${m.id}`}
                                    aria-hidden={!isActive}
                                    tabIndex={isActive ? 0 : -1}
                                    className={`absolute inset-0 flex flex-col sm:flex-row items-center gap-6 sm:gap-10 p-6 sm:p-8 transition-opacity duration-1000 ${isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
                                        }`}
                                >
                                    <img
                                        src={m.imageUrl}
                                        alt=""
                                        className="absolute inset-0 w-full h-full object-cover opacity-15 blur-xl scale-110 pointer-events-none"
                                    />

                                    <img
                                        src={m.imageUrl}
                                        alt={m.title}
                                        className="relative h-64 sm:h-full aspect-[2/3] object-cover rounded-lg shadow-[0_0_20px_rgba(0,0,0,0.6)] shrink-0"
                                    />

                                    <div className="relative text-center sm:text-left space-y-3 max-w-xl">
                                        <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 text-xs text-muted-purple">
                                            <span className="px-2.5 py-0.5 rounded-full bg-dark-red/50 text-ink font-medium">
                                                {m.genre?.title}
                                            </span>
                                            <span>{m.audienceRating?.title}</span>
                                            <span>• {m.releaseDate?.slice(0, 4)}</span>
                                        </div>

                                        <h3 className="text-3xl sm:text-4xl font-bold text-accent-gold text-firework">
                                            {m.title}
                                        </h3>

                                        <p className="text-base font-semibold text-accent-gold">★ {avgScore(m)}</p>

                                        <p className="text-sm sm:text-base text-ink/90 line-clamp-3 leading-relaxed">
                                            {m.synopsis}
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}

                        <button
                            type="button"
                            aria-label="Next newest movie"
                            onClick={() => setActiveIndex((prev) => (prev + 1) % newestMovies.length)}
                            className="group absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 flex items-center justify-center rounded-full bg-bg-dark/70 backdrop-blur-md text-accent-gold border border-accent-gold/30 hover:border-accent-gold hover:bg-surface hover:shadow-[0_0_14px_rgba(198,161,91,0.45)] transition cursor-pointer"
                        >
                            <svg
                                xmlns="http://w3.org"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-5 h-5 translate-x-0.5 group-hover:translate-x-1 transition-transform"
                            >
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                        

                        <div className="absolute bottom-3 right-5 z-20 flex items-center gap-2">
                            {newestMovies.map((m, idx) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    aria-label={`Show ${m.title}`}
                                    onClick={() => setActiveIndex(idx)}
                                    className={`h-2 rounded-full transition-all cursor-pointer ${idx === activeIndex % newestMovies.length
                                        ? 'w-6 bg-accent-gold'
                                        : 'w-2 bg-muted-purple/50 hover:bg-muted-purple'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* All Movies Grid with ABC & Critic Rating Sort */}
            <section>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <h2 className="text-[36px] font-bold text-accent-gold text-firework">
                        All Movies
                    </h2>

                    <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-purple">Sort by:</span>
                        <button
                            type="button"
                            onClick={() => setSortBy('abc')}
                            className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${sortBy === 'abc'
                                ? 'bg-accent-gold text-bg-dark'
                                : 'bg-surface text-ink hover:text-accent-gold'
                                }`}
                        >
                            A–Z
                        </button>
                        <button
                            type="button"
                            onClick={() => setSortBy('rating')}
                            className={`px-3 py-1.5 rounded-lg font-medium transition cursor-pointer ${sortBy === 'rating'
                                ? 'bg-accent-gold text-bg-dark'
                                : 'bg-surface text-ink hover:text-accent-gold'
                                }`}
                        >
                            Critic Rating
                        </button>
                    </div>
                </div>

                {filteredAndSorted.length ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        {filteredAndSorted.map((m) => (
                            <Link
                                key={m.id}
                                to={`/movies/${m.id}`}
                                className="bg-bg-dark rounded-lg overflow-hidden shadow-[0_0_16px_rgba(160,156,176,0.28)] hover:shadow-[0_0_22px_rgba(160,156,176,0.45)] transition flex flex-col"
                            >
                                <img src={m.imageUrl} alt={m.title} className="w-full h-64 object-cover" />
                                <div className="p-3 text-left">
                                    <p className="text-sm font-semibold text-accent-gold">★ {avgScore(m)}</p>
                                    <h3 className="mt-0.5 font-semibold text-ink truncate">{m.title}</h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-muted-purple">No movies match "{search}".</p>
                )}
            </section>
        </main>
    );
}
