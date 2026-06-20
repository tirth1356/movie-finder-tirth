import { useState, useEffect, ReactElement } from 'react';
import { fetchGenres } from '@/utils/tmdb';

interface NavbarProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: { genre?: string, year?: string, language?: string, sort_by?: string }) => void;
  initialQuery?: string;
  viewMode: 'discover' | 'favorites' | 'watch_later';
  onViewModeChange: (mode: 'discover' | 'favorites' | 'watch_later') => void;
}

const NAV_TABS: { key: 'discover' | 'favorites' | 'watch_later'; label: string; icon: ReactElement }[] = [
  {
    key: 'discover',
    label: 'Discover',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    key: 'favorites',
    label: 'Favourites',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
      </svg>
    ),
  },
  {
    key: 'watch_later',
    label: 'Watch Later',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M3.53 2.47a.75.75 0 00-1.06 1.06l18 18a.75.75 0 101.06-1.06l-18-18zM20.25 5A2.25 2.25 0 0118 2.75H6A2.25 2.25 0 003.75 5v14c0 .84.46 1.58 1.14 1.97l13.76-13.76A2.247 2.247 0 0020.25 5z" />
        <path d="M5 21.25L18.47 7.78 20.25 9.56V19A2.25 2.25 0 0118 21.25H5z" />
      </svg>
    ),
  },
];

export default function Navbar({ onSearch, onFilterChange, initialQuery = '', viewMode, onViewModeChange }: NavbarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [sortBy, setSortBy] = useState('popularity.desc');

  useEffect(() => {
    fetchGenres().then(setGenres).catch(console.error);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 400);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  const handleFilterChange = (type: 'genre' | 'year' | 'language' | 'sort', value: string) => {
    const newFilters = {
      genre: type === 'genre' ? value : selectedGenre,
      year: type === 'year' ? value : selectedYear,
      language: type === 'language' ? value : selectedLanguage,
      sort_by: type === 'sort' ? value : sortBy,
    };
    
    if (type === 'genre') setSelectedGenre(value);
    if (type === 'year') setSelectedYear(value);
    if (type === 'language') setSelectedLanguage(value);
    if (type === 'sort') setSortBy(value);
    
    onFilterChange(newFilters);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
  ];

  return (
    <nav className="w-full bg-[#141414]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#333333] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3">

        {/* Top row: Logo | Tabs | Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">

          {/* Logo */}
          <div className="flex items-center gap-3 flex-shrink-0 cursor-pointer" onClick={() => window.location.href = '/'}>
            <span className="text-3xl font-extrabold tracking-tight text-[#FFFDD0] drop-shadow-[0_0_10px_rgba(255,253,208,0.3)]">
              Flix<span className="text-gray-500">Discover</span>
            </span>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 bg-black/40 border border-[#333] rounded-full p-1 flex-shrink-0">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => onViewModeChange(tab.key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  viewMode === tab.key
                    ? tab.key === 'favorites'
                      ? 'bg-[#E50914] text-white shadow-lg shadow-[#E50914]/30'
                      : tab.key === 'watch_later'
                        ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/30'
                        : 'bg-white text-black shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className={`${viewMode === tab.key && tab.key === 'watch_later' ? 'text-black' : ''}`}>
                  {tab.icon}
                </span>
                <span className="hidden sm:block">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full max-w-md">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={viewMode === 'discover' ? "Titles, people, genres..." : `Search in ${viewMode === 'favorites' ? 'Favourites' : 'Watch Later'}...`}
              className="w-full bg-[#000000] text-white rounded-md py-2.5 pl-12 pr-10 focus:outline-none focus:ring-1 focus:ring-gray-400 transition-all border border-[#333333]"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white rounded-full transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

        </div>

        {/* Bottom row: filter dropdowns (only shown in Discover mode) */}
        {viewMode === 'discover' && (
          <div className="flex items-center gap-3 mt-3 w-full overflow-x-auto pb-1 hide-scrollbar px-1">
            
            <div className="relative flex-shrink-0 group">
              <select 
                className="appearance-none bg-black/50 backdrop-blur-md text-gray-200 border border-gray-700 rounded-full pl-5 pr-10 py-2 text-sm font-medium focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] cursor-pointer group-hover:border-gray-400 group-hover:text-white transition-all shadow-sm"
                value={sortBy}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
              >
                <option value="popularity.desc">Trending</option>
                <option value="vote_average.desc">Top Rated</option>
                <option value="primary_release_date.desc">New Releases</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 group-hover:text-white transition-colors">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>

            <div className="relative flex-shrink-0 group">
              <select 
                className="appearance-none bg-black/50 backdrop-blur-md text-gray-200 border border-gray-700 rounded-full pl-5 pr-10 py-2 text-sm font-medium focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] cursor-pointer group-hover:border-gray-400 group-hover:text-white transition-all shadow-sm"
                value={selectedGenre}
                onChange={(e) => handleFilterChange('genre', e.target.value)}
              >
                <option value="">All Genres</option>
                {genres.map(g => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 group-hover:text-white transition-colors">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>

            <div className="relative flex-shrink-0 hidden lg:block group">
              <select 
                className="appearance-none bg-black/50 backdrop-blur-md text-gray-200 border border-gray-700 rounded-full pl-5 pr-10 py-2 text-sm font-medium focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] cursor-pointer group-hover:border-gray-400 group-hover:text-white transition-all shadow-sm"
                value={selectedYear}
                onChange={(e) => handleFilterChange('year', e.target.value)}
              >
                <option value="">Any Year</option>
                {years.map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 group-hover:text-white transition-colors">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>

            <div className="relative flex-shrink-0 hidden xl:block group">
              <select 
                className="appearance-none bg-black/50 backdrop-blur-md text-gray-200 border border-gray-700 rounded-full pl-5 pr-10 py-2 text-sm font-medium focus:outline-none focus:border-[#E50914] focus:ring-1 focus:ring-[#E50914] cursor-pointer group-hover:border-gray-400 group-hover:text-white transition-all shadow-sm"
                value={selectedLanguage}
                onChange={(e) => handleFilterChange('language', e.target.value)}
              >
                <option value="">All Languages</option>
                {languages.map(l => (
                  <option key={l.code} value={l.code}>{l.name}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 group-hover:text-white transition-colors">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>

          </div>
        )}

      </div>
    </nav>
  );
}
