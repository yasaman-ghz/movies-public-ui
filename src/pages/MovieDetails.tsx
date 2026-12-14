import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

const API_URL = import.meta.env.VITE_API_HTTPS_URL;

export default function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState<Movie | null>(null);

    useEffect(() => {
        fetch(`${API_URL}/api/movies/${id}`)
            .then((res) => res.json())
            .then(setMovie);
    }, [id]);

    if (!movie) return <p className="p-4 text-center text-muted-purple">Loading...</p>;

    const formatRuntime = (mins: number) => {
        const hours = Math.floor(mins / 60);
        const minutes = mins % 60;
        return `${mins}m (${hours}h ${minutes}m)`;
    };

    return (
        <main className="max-w-5xl mx-auto p-4">
            <Link to="/" className="text-accent-gold hover:underline inline-block mb-6">
                &larr; Back
            </Link>

            <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
                <img
                    src={movie.imageUrl}
                    alt={movie.title}
                    className="h-[600px] w-auto object-cover rounded shrink-0"
                />
                <div>
                    <h1 className="text-[42px] font-bold text-accent-gold text-firework">
                        {movie.title}
                    </h1>
                    <p className="text-sm text-muted-purple mt-2">
                        {movie.genre?.title} | {movie.audienceRating?.title} | {formatRuntime(movie.runtime)}
                    </p>
                    <p className="mt-4 leading-relaxed max-w-prose">{movie.synopsis}</p>
                </div>
            </div>

            <h2 className="text-[32px] font-bold text-accent-gold text-firework mb-4">
                Reviews
                </h2>
            <div className="space-y-4">
                {movie.criticReviews?.map((r) => (
                    <div key={r.id} className="bg-surface p-4 rounded border border-white/10">
                        <h3 className="font-semibold">
                            {r.title} ({r.rating}/5)
                        </h3>
                        <p className="text-sm text-muted-purple">By {r.user?.name}</p>
                        <p className="mt-2 max-w-prose">{r.description}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}

