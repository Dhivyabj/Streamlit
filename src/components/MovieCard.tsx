import type { Movie } from '../types/movie';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="min-w-[150px]">
      <img
        src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
        alt={movie.title}
        className="rounded-md w-[150px] h-[225px]"
      />
    </Link>
  );
}