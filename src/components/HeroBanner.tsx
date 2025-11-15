import  type { Movie } from '../types/movie';

export default function HeroBanner({ movie }: { movie: Movie }) {
  return (
    <section className="relative h-72 md:h-96">
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      <div className="absolute bottom-10 left-6">
        <h2 className="text-3xl font-bold">{movie.title}</h2>
        <p className="max-w-xl text-sm text-gray-300 mt-2 line-clamp-3">{movie.overview}</p>
        <button className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Play</button>
      </div>
    </section>
  );
}