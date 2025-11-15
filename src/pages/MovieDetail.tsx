import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchMovieById } from '../api/tmdb';
import type{ Movie } from '../types/movie';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    if (id) fetchMovieById(id).then(setMovie);
  }, [id]);

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="p-4 pt-20">
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        className="w-full h-96 object-cover rounded"
      />
      <h1 className="text-2xl font-bold mt-4">{movie.title}</h1>
      <p className="mt-2 text-gray-700">{movie.overview}</p>
      <p className="mt-1 text-sm text-gray-500">Release: {movie.release_date}</p>
    </div>
  );
}