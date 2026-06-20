"use client";

import { useState, useEffect, useCallback } from 'react';
import { Movie, fetchPopularMovies, searchMovies, discoverMovies } from '@/utils/tmdb';
import MovieGrid from '@/components/MovieGrid';
import Navbar from '@/components/Navbar';
import PaginationControls from '@/components/PaginationControls';
import LoadingState from '@/components/LoadingState';
import ErrorState from '@/components/ErrorState';
import EmptyState from '@/components/EmptyState';
import MovieModal from '@/components/MovieModal';
import Footer from '@/components/Footer';
import MovieCard from '@/components/MovieCard';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Movie[]>([]);
  const [viewMode, setViewMode] = useState<'discover' | 'favorites' | 'watch_later'>('discover');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [filters, setFilters] = useState<{ genre?: string, year?: string, language?: string, sort_by?: string }>({});
  
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const storedFavorites = localStorage.getItem('movieFavorites');
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites));
      } catch (e) {
        console.error("Failed to parse favorites");
      }
    }

    const storedWatchLater = localStorage.getItem('movieWatchLater');
    if (storedWatchLater) {
      try {
        setWatchLater(JSON.parse(storedWatchLater));
      } catch (e) {
        console.error("Failed to parse watch later");
      }
    }
    
    const storedRecent = localStorage.getItem('recentlyViewed');
    if (storedRecent) {
      try {
        setRecentlyViewed(JSON.parse(storedRecent));
      } catch (e) {
        console.error("Failed to parse recently viewed");
      }
    }

    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get('page');
    const queryParam = params.get('query');
    const viewParam = params.get('view');
    
    if (pageParam && !isNaN(Number(pageParam))) {
      setCurrentPage(Number(pageParam));
    }
    if (queryParam) {
      setSearchQuery(queryParam);
    }
    if (viewParam === 'favorites' || viewParam === 'watch_later') {
      setViewMode(viewParam);
    }
    
    setIsInitialized(true);
  }, []);

  const saveFavorites = (newFavorites: Movie[]) => {
    setFavorites(newFavorites);
    localStorage.setItem('movieFavorites', JSON.stringify(newFavorites));
  };

  const handleToggleFavorite = (e: React.MouseEvent, movie: Movie) => {
    e.stopPropagation();
    const isFav = favorites.some(f => f.id === movie.id);
    if (isFav) {
      saveFavorites(favorites.filter(f => f.id !== movie.id));
    } else {
      saveFavorites([...favorites, movie]);
    }
  };

  const saveWatchLater = (newWatchLater: Movie[]) => {
    setWatchLater(newWatchLater);
    localStorage.setItem('movieWatchLater', JSON.stringify(newWatchLater));
  };

  const handleToggleWatchLater = (e: React.MouseEvent, movie: Movie) => {
    e.stopPropagation();
    const isWL = watchLater.some(w => w.id === movie.id);
    if (isWL) {
      saveWatchLater(watchLater.filter(w => w.id !== movie.id));
    } else {
      saveWatchLater([...watchLater, movie]);
    }
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    
    const newRecent = [movie, ...recentlyViewed.filter(m => m.id !== movie.id)].slice(0, 5);
    setRecentlyViewed(newRecent);
    localStorage.setItem('recentlyViewed', JSON.stringify(newRecent));
  };

  const loadMovies = useCallback(async () => {
    if (!isInitialized || viewMode !== 'discover') return;
    
    setIsLoading(true);
    setError(false);
    try {
      let data;
      if (searchQuery.trim() !== '') {
        data = await searchMovies(searchQuery, currentPage);
      } else if (filters.genre || filters.year || filters.language || filters.sort_by) {
        data = await discoverMovies(currentPage, filters);
      } else {
        data = await fetchPopularMovies(currentPage);
      }
      setMovies(data.results);
      setTotalPages(data.totalPages);
      
      const url = new URL(window.location.href);
      if (currentPage > 1) {
        url.searchParams.set('page', currentPage.toString());
      } else {
        url.searchParams.delete('page');
      }
      if (searchQuery) {
        url.searchParams.set('query', searchQuery);
      } else {
        url.searchParams.delete('query');
      }
      window.history.replaceState({}, '', url);

    } catch (err) {
      setError(true);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, searchQuery, filters, isInitialized, viewMode]);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  useEffect(() => {
    if (!isInitialized) return;
    const url = new URL(window.location.href);
    if (viewMode !== 'discover') {
      url.searchParams.set('view', viewMode);
      url.searchParams.delete('page');
    } else {
      url.searchParams.delete('view');
      if (currentPage > 1) {
        url.searchParams.set('page', currentPage.toString());
      }
    }
    window.history.replaceState({}, '', url);
  }, [viewMode, isInitialized, currentPage]);

  const handleSearch = (query: string) => {
    if (query !== searchQuery) {
      setSearchQuery(query);
      setCurrentPage(1);
    }
  };

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    if (searchQuery) setSearchQuery('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getFilteredList = (list: Movie[]) => {
    if (!searchQuery.trim()) return list;
    return list.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));
  };

  const displayedMovies = viewMode === 'discover'
    ? movies
    : viewMode === 'favorites'
      ? getFilteredList(favorites)
      : getFilteredList(watchLater);

  const showLoading = viewMode === 'discover' && isLoading;
  const showError = viewMode === 'discover' && error;

  return (
    <div className="flex flex-col min-h-full">
      <Navbar 
        initialQuery={searchQuery} 
        onSearch={handleSearch} 
        onFilterChange={handleFilterChange} 
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      
      <div className="max-w-7xl mx-auto px-4 py-8 w-full flex-grow">
        {showLoading ? (
          <LoadingState />
        ) : showError ? (
          <ErrorState onRetry={loadMovies} />
        ) : (
          <div className="animate-in fade-in duration-500">
            {viewMode === 'discover' && searchQuery === '' && Object.keys(filters).length === 0 && recentlyViewed.length > 0 && currentPage === 1 && (
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-white mb-4 border-l-4 border-[#E50914] pl-3">Recently Viewed</h2>
                <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                  {recentlyViewed.map(movie => (
                    <div key={movie.id} className="flex-none w-36 md:w-48">
                      <MovieCard 
                        movie={movie} 
                        onClick={handleMovieClick} 
                        isFavorite={favorites.some(f => f.id === movie.id)}
                        onToggleFavorite={handleToggleFavorite}
                        isWatchLater={watchLater.some(w => w.id === movie.id)}
                        onToggleWatchLater={handleToggleWatchLater}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {viewMode !== 'discover' && (
              <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-[#E50914] pl-3 capitalize">
                {viewMode.replace('_', ' ')} ({displayedMovies.length})
              </h2>
            )}
            
            {displayedMovies.length === 0 ? (
              <EmptyState query={searchQuery || (viewMode === 'discover' ? "current filters" : `your ${viewMode.replace('_', ' ')} list`)} />
            ) : (
              <>
                <MovieGrid 
                  movies={displayedMovies} 
                  onMovieClick={handleMovieClick} 
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  watchLater={watchLater}
                  onToggleWatchLater={handleToggleWatchLater}
                />
                
                {viewMode === 'discover' && (
                  <PaginationControls 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
          isFavorite={favorites.some(f => f.id === selectedMovie.id)}
          onToggleFavorite={handleToggleFavorite}
          isWatchLater={watchLater.some(w => w.id === selectedMovie.id)}
          onToggleWatchLater={handleToggleWatchLater}
          onMovieSelect={handleMovieClick}
        />
      )}

      <Footer />
    </div>
  );
}
