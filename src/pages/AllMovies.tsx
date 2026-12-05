import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

const API_URL = import.meta.env.VITE_API_HTTPS_URL;

export default function AllMovies() {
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
        return `${avg.toFixed(1)} out of 5`;
    };

    return (
        <main>
            <h1>Movies</h1>
            {movies.map((m) => (
                <Link key={m.id} to={`/movies/${m.id}`}>
                    <img src={m.imageUrl} alt={m.title} />
                    <h2>{m.title}</h2>
                    <p>{avgScore(m)}</p>
                </Link>
            ))}
        </main>
    );
}
