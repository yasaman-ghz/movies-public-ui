import { Routes, Route } from 'react-router-dom';
import AllMovies from './pages/AllMovies';
import MovieDetails from './pages/MovieDetails';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Routes>
        <Route path="/" element={<AllMovies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
      </Routes>
    </div>
  );
}
