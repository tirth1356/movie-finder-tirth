import { Movie, getSimilarMovies } from '@/utils/tmdb';
import Image from 'next/image';
import { useState, useEffect } from 'react';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, movie: Movie) => void;
  isWatchLater: boolean;
  onToggleWatchLater: (e: React.MouseEvent, movie: Movie) => void;
  onMovieSelect?: (movie: Movie) => void;
}

export default function MovieModal({ movie, onClose, isFavorite, onToggleFavorite, isWatchLater, onToggleWatchLater, onMovieSelect }: MovieModalProps) {
  const [similarMovies, setSimilarMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getSimilarMovies(movie.id).then(setSimilarMovies).catch(console.error);
  }, [movie.id]);

  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster';
    
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;
    
  const year = movie.release_date ? movie.release_date.split('-')[0] : 'Unknown';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80" onClick={onClose}>
      <div 
        className="bg-[#141414] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col relative shadow-[0_0_20px_rgba(0,0,0,0.8)] transform animate-in fade-in zoom-in duration-300"
        onClick={e => e.stopPropagation()}
      >
        {backdropUrl && (
          <div className="absolute top-0 left-0 right-0 h-96 z-0 hidden md:block">
            <Image 
              src={backdropUrl} 
              alt={`${movie.title} backdrop`} 
              fill
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/50 to-transparent" />
          </div>
        )}

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/50 text-white hover:bg-black rounded-full transition-colors border border-gray-600 hover:border-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative z-10 flex flex-col md:flex-row w-full p-8 md:p-10 pt-16 md:pt-24 gap-8">
          <div className="w-full md:w-1/3 relative aspect-[2/3] md:min-h-[450px] flex-shrink-0 shadow-2xl rounded-md overflow-hidden">
            <Image 
              src={posterUrl} 
              alt={movie.title} 
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          
          <div className="w-full md:w-2/3 flex flex-col">
            <div className="mb-6">
              <h2 className="text-4xl font-bold text-white mb-3 tracking-tight drop-shadow-md">{movie.title}</h2>
              <div className="flex items-center gap-4 text-gray-400 font-medium">
                <span className="text-green-500 font-bold">{Math.round(movie.vote_average * 10)}% Match</span>
                <span>{year}</span>
                {movie.runtime !== undefined && movie.runtime > 0 && (
                  <span>{movie.runtime} min</span>
                )}
                <span className="border border-gray-500 px-1 text-xs rounded text-gray-300">HD</span>
              </div>
            </div>

            <div className="mb-8 flex flex-wrap gap-3 items-center">
              <button className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded font-bold hover:bg-gray-200 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                </svg>
                Play
              </button>

              <button
                onClick={(e) => onToggleFavorite(e, movie)}
                title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                className={`flex items-center gap-2 px-4 py-2.5 rounded font-semibold transition-all border-2 text-sm ${
                  isFavorite
                    ? 'bg-[#E50914]/20 border-[#E50914] text-[#E50914]'
                    : 'bg-transparent border-gray-500 text-white hover:border-white'
                }`}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill={isFavorite ? "#E50914" : "none"}
                  stroke={isFavorite ? "#E50914" : "currentColor"}
                  className="w-5 h-5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {isFavorite ? 'Liked' : 'Like'}
              </button>

              <button
                onClick={(e) => onToggleWatchLater(e, movie)}
                title={isWatchLater ? "Remove from Watch Later" : "Add to Watch Later"}
                className={`flex items-center gap-2 px-4 py-2.5 rounded font-semibold transition-all border-2 text-sm ${
                  isWatchLater
                    ? 'bg-yellow-500/20 border-yellow-400 text-yellow-400'
                    : 'bg-transparent border-gray-500 text-white hover:border-white'
                }`}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 24 24" 
                  fill={isWatchLater ? "#FACC15" : "none"}
                  stroke={isWatchLater ? "#FACC15" : "currentColor"}
                  className="w-5 h-5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                {isWatchLater ? 'In Watchlist' : 'Watch Later'}
              </button>
            </div>

            <p className="text-white leading-relaxed text-lg font-light drop-shadow-md mb-6">
              {movie.overview || "No overview available."}
            </p>

            {movie.genres && movie.genres.length > 0 && (
              <div className="text-sm">
                <span className="text-gray-400">Genres: </span>
                <span className="text-white drop-shadow-sm">
                  {movie.genres.map(g => g.name).join(', ')}
                </span>
              </div>
            )}
          </div>
        </div>

        {similarMovies.length > 0 && (
          <div className="w-full p-8 md:p-10 pt-0 border-t border-[#333333] mt-4 relative z-10">
            <h3 className="text-2xl font-bold text-white mb-6">More Like This</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {similarMovies.map(sm => (
                <div 
                  key={sm.id} 
                  className="relative aspect-[2/3] rounded overflow-hidden cursor-pointer group bg-[#222222]"
                  onClick={() => onMovieSelect?.(sm)}
                >
                  <Image 
                    src={sm.poster_path ? `https://image.tmdb.org/t/p/w300${sm.poster_path}` : 'https://via.placeholder.com/300x450'}
                    alt={sm.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-12 h-12">
                      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm14.024-.983a1.125 1.125 0 0 1 0 1.966l-5.603 3.113A1.125 1.125 0 0 1 9 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113Z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
