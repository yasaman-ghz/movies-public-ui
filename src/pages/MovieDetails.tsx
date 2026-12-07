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

    if (!movie) return <p>Loading...</p>;

    return (
        <main style={{ display: 'grid', placeItems: 'center', padding: '16px' }}>
            <Link to="/">Back</Link>
            <img src={movie.imageUrl} alt={movie.title} style={{height: '600px'}} />
            <h1>{movie.title}</h1>
            <p>{movie.genre?.title} | {movie.audienceRating?.title} | {movie.runtime}m</p>
            <p>{movie.synopsis}</p>

            <h2>Critic Reviews</h2>
            {movie.criticReviews?.map((r) => (
                <div key={r.id}>
                    <h3>{r.title} ({r.rating}/5)</h3>
                    <p>By {r.user?.name}</p>
                    <p>{r.description}</p>
                </div>
            ))}
        </main>
    );
}
