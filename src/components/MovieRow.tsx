import type { Movie } from '../types/movie';
import MovieCard from './MovieCard';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <section className="my-6 px-4">
      <h2 className="text-lg font-semibold mb-2">{categoryTitle}</h2>
      <div className="flex gap-3 overflow-x-auto scroll-snap-x scroll-snap-mandatory px-4">
        {movies.map((movie) => (
          <div className="scroll-snap-start">
            <MovieCard movie={movie} />
          </div>

          
        ))}
      </div>
    </section>
  );
}