export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  overview: string;
  genre_ids?: number[];
  genres?: { id: number; name: string }[];
  runtime?: number;
}

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

const TMDB_PAGE_SIZE = 20;
export const APP_PAGE_SIZE = 12;

const fetchFromAPI = async <T>(endpoint: string, params: Record<string, string> = {}): Promise<T> => {
  const query = new URLSearchParams({ endpoint, ...params });
  const response = await fetch(`/api/tmdb?${query.toString()}`);

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

const fetchWithCustomPagination = async (
  appPage: number,
  endpoint: string,
  extraParams: Record<string, string> = {}
): Promise<{ results: Movie[]; totalPages: number }> => {
  const startIndex = (appPage - 1) * APP_PAGE_SIZE;
  const endIndex = startIndex + APP_PAGE_SIZE;

  const startTmdbPage = Math.floor(startIndex / TMDB_PAGE_SIZE) + 1;
  const endTmdbPage = Math.floor((endIndex - 1) / TMDB_PAGE_SIZE) + 1;

  let allResults: Movie[] = [];
  let totalResults = 0;

  for (let page = startTmdbPage; page <= endTmdbPage; page++) {
    const data = await fetchFromAPI<PaginatedResponse<Movie>>(endpoint, { ...extraParams, page: page.toString() });
    if (page === startTmdbPage) totalResults = data.total_results;
    allResults = allResults.concat(data.results);
  }

  const globalOffset = (startTmdbPage - 1) * TMDB_PAGE_SIZE;
  const pageResults = allResults.slice(startIndex - globalOffset, endIndex - globalOffset);
  const totalPages = Math.ceil(totalResults / APP_PAGE_SIZE);

  return { results: pageResults, totalPages };
};

export const fetchPopularMovies = (page: number) =>
  fetchWithCustomPagination(page, '/movie/popular');

export const searchMovies = (query: string, page: number) =>
  fetchWithCustomPagination(page, '/search/movie', { query });

export const discoverMovies = (
  page: number,
  filters: { genre?: string; year?: string; language?: string; sort_by?: string }
) => {
  const params: Record<string, string> = { sort_by: filters.sort_by || 'popularity.desc' };
  if (filters.genre) params.with_genres = filters.genre;
  if (filters.year) params.primary_release_year = filters.year;
  if (filters.language) params.with_original_language = filters.language;
  return fetchWithCustomPagination(page, '/discover/movie', params);
};

export const getSimilarMovies = async (id: number): Promise<Movie[]> => {
  let data = await fetchFromAPI<{ results: Movie[] }>(`/movie/${id}/similar`);
  if (!data.results || data.results.length === 0) {
    data = await fetchFromAPI<{ results: Movie[] }>(`/movie/${id}/recommendations`);
  }
  return (data.results || []).slice(0, 4);
};

export const fetchGenres = async (): Promise<{ id: number; name: string }[]> => {
  const data = await fetchFromAPI<{ genres: { id: number; name: string }[] }>('/genre/movie/list');
  return data.genres;
};
