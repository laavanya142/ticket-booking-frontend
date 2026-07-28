import { MOCK_MOVIES, MOCK_LIVE_EVENTS } from '../../landing/data/mockData';
import { Movie, LiveEvent } from '../../landing/types/landing.types';
import { EventFilterParams, PaginatedEventsResult, UnifiedEventItem } from '../types/events.types';
import { apiClient } from '../../../services/apiClient';

// Helper to convert Movie -> UnifiedEventItem
export const mapMovieToUnified = (m: Movie): UnifiedEventItem => ({
  id: m.id,
  title: m.title,
  type: 'movie',
  category: 'movies',
  posterUrl: m.posterUrl,
  bannerUrl: m.bannerUrl,
  rating: m.rating,
  votesCount: m.votesCount,
  languages: m.languages,
  formats: m.formats,
  genres: m.genres,
  durationOrDate: `${Math.floor(m.durationMinutes / 60)}h ${m.durationMinutes % 60}m • ${m.ageRating}`,
  venueOrDirector: `Dir: ${m.director}`,
  cityName: 'All Major Theatres',
  startingPrice: m.startingPrice || 180,
  isPromoted: m.isPromoted,
  ageRating: m.ageRating,
  trailerUrl: m.trailerUrl,
  rawMovie: m,
});

// Helper to convert LiveEvent -> UnifiedEventItem
export const mapLiveEventToUnified = (e: LiveEvent): UnifiedEventItem => ({
  id: e.id,
  title: e.title,
  type: 'event',
  category: e.category,
  posterUrl: e.posterUrl,
  bannerUrl: e.bannerUrl,
  rating: e.rating,
  votesCount: e.votesCount,
  languages: ['English', 'Hindi'], // Default language list for events
  formats: ['Live Event', 'VIP Pass'],
  genres: e.tags,
  durationOrDate: e.dateStr,
  venueOrDirector: e.venue,
  cityName: e.cityName,
  startingPrice: e.startingPrice,
  isPromoted: e.isPopular,
  rawEvent: e,
});

export const getUnifiedEvents = (params: EventFilterParams): PaginatedEventsResult => {
  let allItems: UnifiedEventItem[] = [
    ...MOCK_MOVIES.map(mapMovieToUnified),
    ...MOCK_LIVE_EVENTS.map(mapLiveEventToUnified),
  ];

  // 1. Category Filter
  if (params.category && params.category !== 'all') {
    allItems = allItems.filter((item) => {
      if (params.category === 'movies') return item.type === 'movie';
      return item.category === params.category;
    });
  }

  // 2. City Filter
  if (params.cityId) {
    const cId = params.cityId.toLowerCase();
    allItems = allItems.filter((item) => {
      if (item.rawMovie) {
        return !item.rawMovie.cityIds || item.rawMovie.cityIds.includes(cId);
      }
      if (item.rawEvent) {
        return !item.rawEvent.cityIds || item.rawEvent.cityIds.includes(cId);
      }
      return true;
    });
  }

  // 3. Search Query
  if (params.searchQuery && params.searchQuery.trim().length > 0) {
    const q = params.searchQuery.toLowerCase().trim();
    allItems = allItems.filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(q);
      const genreMatch = item.genres?.some((g) => g.toLowerCase().includes(q));
      const castMatch = item.rawMovie?.cast?.some((c) => c.toLowerCase().includes(q));
      const venueMatch = item.venueOrDirector?.toLowerCase().includes(q);
      return titleMatch || genreMatch || castMatch || venueMatch;
    });
  }

  // 4. Price Range
  if (params.priceRange) {
    const [minPrice, maxPrice] = params.priceRange;
    allItems = allItems.filter(
      (item) => item.startingPrice >= minPrice && item.startingPrice <= maxPrice
    );
  }

  // 5. Formats Filter
  if (params.formats && params.formats.length > 0) {
    allItems = allItems.filter((item) =>
      item.formats?.some((f) => params.formats?.includes(f))
    );
  }

  // 6. Languages Filter
  if (params.languages && params.languages.length > 0) {
    allItems = allItems.filter((item) =>
      item.languages?.some((l) => params.languages?.includes(l))
    );
  }

  // 7. Genres Filter
  if (params.genres && params.genres.length > 0) {
    allItems = allItems.filter((item) =>
      item.genres?.some((g) => params.genres?.includes(g))
    );
  }

  // 8. Sorting
  const sortBy = params.sortBy || 'popularity';
  allItems.sort((a, b) => {
    if (sortBy === 'rating-desc') {
      return (b.rating || 0) - (a.rating || 0);
    }
    if (sortBy === 'price-asc') {
      return a.startingPrice - b.startingPrice;
    }
    if (sortBy === 'price-desc') {
      return b.startingPrice - a.startingPrice;
    }
    if (sortBy === 'date-asc') {
      return a.title.localeCompare(b.title);
    }
    // Default: popularity
    return (b.votesCount || 0) - (a.votesCount || 0);
  });

  // 9. Pagination
  const page = params.page || 1;
  const pageSize = params.pageSize || 12;
  const totalCount = allItems.length;
  const totalPages = Math.ceil(totalCount / pageSize) || 1;
  const startIndex = (page - 1) * pageSize;
  const paginatedItems = allItems.slice(startIndex, startIndex + pageSize);

  return {
    items: paginatedItems,
    totalCount,
    currentPage: page,
    totalPages,
  };
};

export const fetchEventsListApi = async (params: EventFilterParams): Promise<PaginatedEventsResult> => {
  try {
    // Attempt backend integration with Spring Boot Event Service endpoint
    const response = await apiClient.get<PaginatedEventsResult>('/events/search', {
      params,
    });
    if (response.data && Array.isArray(response.data.items)) {
      return response.data;
    }
    return getUnifiedEvents(params);
  } catch {
    // Fallback to rich filtered mock data
    return getUnifiedEvents(params);
  }
};
