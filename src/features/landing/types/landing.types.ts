export type EventCategory = 'movies' | 'stream' | 'events' | 'plays' | 'sports' | 'activities';

export interface City {
  id: string;
  name: string;
  state?: string;
  isPopular?: boolean;
  icon?: string;
}

export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  bannerUrl: string;
  rating: number;
  votesCount: number;
  languages: string[];
  formats: string[];
  genres: string[];
  durationMinutes: number;
  releaseDate: string;
  ageRating: string;
  description: string;
  cast: string[];
  director: string;
  trailerUrl: string;
  isPromoted?: boolean;
  startingPrice: number;
  cityIds?: string[];
}

export interface LiveEvent {
  id: string;
  title: string;
  category: 'concert' | 'comedy' | 'play' | 'sports' | 'activity';
  posterUrl: string;
  bannerUrl?: string;
  dateStr: string;
  venue: string;
  cityName: string;
  startingPrice: number;
  rating?: number;
  votesCount?: number;
  tags: string[];
  artistOrTeams?: string;
  isPopular?: boolean;
  cityIds?: string[];
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  badgeText: string;
  imageUrl: string;
  trailerUrl: string;
  category: string;
  rating?: number;
  type: 'movie' | 'event';
  targetId: string;
  bgGradient: string;
}

export interface CinemaChain {
  id: string;
  name: string;
  logoText: string;
  screensCount: number;
  speciality: string;
  color: string;
}

export interface Offer {
  id: string;
  title: string;
  code: string;
  description: string;
  bankLogo: string;
  validity: string;
  discountPercentage: number;
  maxDiscount: number;
}
