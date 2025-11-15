import { useEffect, useState } from 'react';
import { fetchPopularMovies } from '../api/tmdb';
import type { Movie } from '../types/movie';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    fetchPopularMovies().then(setMovies);
  }, []);

  return (
    <div className="pt-20">
      {movies.length > 0 && <HeroBanner movie={movies[0]} />}
      <MovieRow movies={movies} categoryTitle="Popular Now" />
    </div>
  );
}