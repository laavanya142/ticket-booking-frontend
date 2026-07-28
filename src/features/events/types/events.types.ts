import { Movie, LiveEvent } from '../../landing/types/landing.types';

export type EventType = 'all' | 'movies' | 'concerts' | 'comedy' | 'sports' | 'plays' | 'activities';

export type SortOption = 'popularity' | 'rating-desc' | 'price-asc' | 'price-desc' | 'date-asc';

export type ViewMode = 'grid' | 'list';

export interface EventFilterParams {
  category: EventType;
  cityId?: string;
  searchQuery?: string;
  dateFilter?: 'all' | 'today' | 'tomorrow' | 'weekend' | 'this-week';
  priceRange?: [number, number]; // [min, max]
  formats?: string[]; // ['IMAX 3D', '3D', '2D', '4DX', 'Live']
  languages?: string[]; // ['Hindi', 'English', 'Telugu', 'Tamil']
  genres?: string[]; // ['Action', 'Comedy', 'Drama', 'Sci-Fi']
  sortBy?: SortOption;
  page?: number;
  pageSize?: number;
}

export interface UnifiedEventItem {
  id: string;
  title: string;
  type: 'movie' | 'event';
  category: string;
  posterUrl: string;
  bannerUrl?: string;
  rating?: number;
  votesCount?: number;
  languages?: string[];
  formats?: string[];
  genres?: string[];
  durationOrDate: string;
  venueOrDirector?: string;
  cityName: string;
  startingPrice: number;
  isPromoted?: boolean;
  ageRating?: string;
  trailerUrl?: string;
  rawMovie?: Movie;
  rawEvent?: LiveEvent;
}

export interface PaginatedEventsResult {
  items: UnifiedEventItem[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}
