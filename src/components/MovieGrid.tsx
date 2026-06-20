import { Movie } from '@/utils/tmdb';
import MovieCard from './MovieCard';

interface MovieGridProps {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  favorites: Movie[];
  onToggleFavorite: (e: React.MouseEvent, movie: Movie) => void;
  watchLater: Movie[];
  onToggleWatchLater: (e: React.MouseEvent, movie: Movie) => void;
}

export default function MovieGrid({ movies, onMovieClick, favorites, onToggleFavorite, watchLater, onToggleWatchLater }: MovieGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mx-auto">
      {movies.map((movie) => (
        <MovieCard 
          key={movie.id} 
          movie={movie} 
          onClick={onMovieClick}
          isFavorite={favorites.some(f => f.id === movie.id)}
          onToggleFavorite={onToggleFavorite}
          isWatchLater={watchLater.some(w => w.id === movie.id)}
          onToggleWatchLater={onToggleWatchLater}
        />
      ))}
    </div>
  );
}
