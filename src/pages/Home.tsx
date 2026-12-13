import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

const API_URL = import.meta.env.VITE_API_HTTPS_URL;

export default function Home({ search }: { search: string }) {
    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {
        fetch(`${API_URL}/api/movies`)
            .then((res) => res.json())
            .then((list: Movie[]) =>
                Promise.all(list.map((m) => fetch(`${API_URL}/api/movies/${m.id}`).then((r) => r.json())))
            )
            .then(setMovies);
    }, []);

    const avgScore = (m: Movie) => {
        const reviews = m.criticReviews ?? [];
        if (!reviews.length) return 'No reviews';
        const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        return `${avg.toFixed(1)}/5`;
    };

    const query = search.trim().toLowerCase();
    const filtered = query
        ? movies.filter((m) => m.title.toLowerCase().includes(query))
        : movies;

    return (
        <main className="max-w-5xl mx-auto px-4 py-8 text-accent-gold">
            {filtered.length ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                    {filtered.map((m) => (
                        <Link
                            key={m.id}
                            to={`/movies/${m.id}`}
                            className="bg-bg-dark rounded-lg overflow-hidden shadow-[0_0_16px_rgba(160,156,176,0.28)] hover:shadow-[0_0_22px_rgba(160,156,176,0.45)] transition flex flex-col"
                        >
                            <img src={m.imageUrl} alt={m.title} className="w-full h-64 object-cover" />
                            <div className="p-3 text-left">
                                <p className="text-sm font-semibold text-accent-gold">★ {avgScore(m)}</p>
                                <h2 className="mt-0.5 font-semibold text-ink truncate">{m.title}</h2>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="text-center text-muted-purple">No movies match "{search}".</p>
            )}
        </main>
    );
}
