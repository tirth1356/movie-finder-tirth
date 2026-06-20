import Image from 'next/image';
import { Movie } from '@/utils/tmdb';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, movie: Movie) => void;
  isWatchLater: boolean;
  onToggleWatchLater: (e: React.MouseEvent, movie: Movie) => void;
}

export default function MovieCard({ movie, onClick, isFavorite, onToggleFavorite, isWatchLater, onToggleWatchLater }: MovieCardProps) {
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster';
    
  const title = movie.title.length > 40 ? movie.title.substring(0, 40) + '...' : movie.title;

  return (
    <div 
      className="bg-[#141414] rounded-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10 hover:shadow-xl group relative flex flex-col h-full"
      onClick={() => onClick(movie)}
    >
      <div className="relative w-full aspect-[2/3] min-w-[150px] overflow-hidden rounded-md">
        <Image 
          src={posterUrl} 
          alt={movie.title} 
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-all duration-200 scale-90 group-hover:scale-100">
          <button
            onClick={(e) => onToggleFavorite(e, movie)}
            title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            className={`p-1.5 rounded-full transition-all border ${
              isFavorite
                ? 'bg-[#E50914]/20 border-[#E50914]'
                : 'bg-black/60 border-transparent hover:border-white'
            }`}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill={isFavorite ? "#E50914" : "none"}
              stroke={isFavorite ? "#E50914" : "white"}
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          <button
            onClick={(e) => onToggleWatchLater(e, movie)}
            title={isWatchLater ? "Remove from Watch Later" : "Add to Watch Later"}
            className={`p-1.5 rounded-full transition-all border ${
              isWatchLater
                ? 'bg-yellow-500/20 border-yellow-400'
                : 'bg-black/60 border-transparent hover:border-white'
            }`}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill={isWatchLater ? "#FACC15" : "none"}
              stroke={isWatchLater ? "#FACC15" : "white"}
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>

        {isFavorite && (
          <div className="absolute top-2 left-2 z-10">
            <div className="bg-[#E50914] rounded-full p-1 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-3 h-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end">
        <h3 className="text-white font-bold text-sm md:text-base leading-tight drop-shadow-md">{title}</h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-green-500 font-bold text-xs">{Math.round(movie.vote_average * 10)}% Match</span>
          <span className="border border-gray-400 text-gray-300 px-1 text-[10px] rounded">13+</span>
        </div>
      </div>
    </div>
  );
}
