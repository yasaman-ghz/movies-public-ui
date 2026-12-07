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
        return `${avg.toFixed(1)}/5`;
    };

    return (
        <div style={{ backgroundColor: 'var(--my-bg-dark)', color: 'var(--my-accent-gold)' }}>
            <h2 style={{ textAlign: 'center', margin: '16px 0', fontWeight: 'bold' , fontSize: '48px'}}>Movies</h2>
            <div className="movies-grid" style={{ display: 'grid', justifyContent: 'center', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', width: '100%' }} >
            {movies.map((m) => (
                <div className="movie-card" style={{ padding: '8px', borderRadius: '4px', textAlign: 'center' , display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Link key={m.id} to={`/movies/${m.id}`}>
                    <img src={m.imageUrl} alt={m.title} style={{height: '500px'}}/>
                    <h3>{m.title}</h3>
                    <p>Average score: {avgScore(m)}</p>
                </Link>
                </div>
            ))}
            </div>
        </div>
    );
}
