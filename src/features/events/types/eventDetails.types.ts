import { Movie, LiveEvent } from '../../landing/types/landing.types';

export interface CastMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface VenueFacility {
  id: string;
  label: string;
  iconName: 'wifi' | 'parking' | 'food' | 'accessibility' | 'audio' | 'screen' | 'recline';
}

export interface ShowtimeSlot {
  id: string;
  time: string; // e.g. "10:30 AM", "02:15 PM"
  format: string; // e.g. "IMAX 3D", "4DX", "Dolby 7.1"
  language: string;
  priceMin: number;
  priceMax: number;
  availability: 'available' | 'filling-fast' | 'almost-full' | 'sold-out';
  cancellationAvailable: boolean;
}

export interface CinemaShowtimeVenue {
  id: string;
  cinemaName: string;
  chainLogo?: string;
  address: string;
  distanceKm?: number;
  facilities: VenueFacility[];
  slots: ShowtimeSlot[];
}

export interface DetailedEventData {
  id: string;
  title: string;
  type: 'movie' | 'event';
  category: string;
  posterUrl: string;
  bannerUrl: string;
  rating?: number;
  votesCount?: number;
  languages: string[];
  formats: string[];
  genres: string[];
  durationMinutes?: number;
  dateRangeStr?: string;
  releaseDate?: string;
  ageRating?: string;
  synopsis: string;
  directorOrOrganizer: string;
  cast: CastMember[];
  galleryImages: string[];
  trailerUrl?: string;
  startingPrice: number;
  cityName: string;
  venues: CinemaShowtimeVenue[];
  rawMovie?: Movie;
  rawEvent?: LiveEvent;
}
