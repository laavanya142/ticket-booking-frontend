import axios from 'axios';
import { MOCK_HERO_BANNERS, MOCK_MOVIES, MOCK_LIVE_EVENTS, MOCK_OFFERS, MOCK_CINEMA_CHAINS } from '../features/landing/data/mockData';
import { HeroBanner, Movie, LiveEvent, Offer, CinemaChain } from '../features/landing/types/landing.types';

// Spring Boot API Gateway base URL
const env = (import.meta as unknown as { env?: Record<string, string> }).env;
const API_BASE_URL = env?.VITE_API_GATEWAY_URL || '/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Interceptor for Auth token if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('showtix_auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Event Service API calls with resilient Mock fallback
export const eventService = {
  getHeroBanners: async (): Promise<HeroBanner[]> => {
    try {
      const response = await apiClient.get<HeroBanner[]>('/events/hero-banners');
      if (Array.isArray(response.data)) return response.data;
      return MOCK_HERO_BANNERS;
    } catch {
      // Return realistic mock data if backend microservice endpoint is offline
      return MOCK_HERO_BANNERS;
    }
  },

  getRecommendedMovies: async (cityId?: string): Promise<Movie[]> => {
    try {
      const response = await apiClient.get<Movie[]>('/events/movies/recommended', { params: { cityId } });
      if (Array.isArray(response.data)) return response.data;
      if (cityId) {
        return MOCK_MOVIES.filter(m => !m.cityIds || m.cityIds.includes(cityId));
      }
      return MOCK_MOVIES;
    } catch {
      if (cityId) {
        return MOCK_MOVIES.filter(m => !m.cityIds || m.cityIds.includes(cityId));
      }
      return MOCK_MOVIES;
    }
  },

  getLiveEvents: async (category?: string, cityId?: string): Promise<LiveEvent[]> => {
    try {
      const response = await apiClient.get<LiveEvent[]>('/events/live', { params: { category, cityId } });
      if (Array.isArray(response.data)) return response.data;
      let events = MOCK_LIVE_EVENTS;
      if (category && category !== 'all') {
        events = events.filter(e => e.category === category);
      }
      if (cityId) {
        events = events.filter(e => !e.cityIds || e.cityIds.includes(cityId));
      }
      return events;
    } catch {
      let events = MOCK_LIVE_EVENTS;
      if (category && category !== 'all') {
        events = events.filter(e => e.category === category);
      }
      if (cityId) {
        events = events.filter(e => !e.cityIds || e.cityIds.includes(cityId));
      }
      return events;
    }
  },

  getMovieById: async (id: string): Promise<Movie | undefined> => {
    try {
      const response = await apiClient.get<Movie>(`/events/movies/${id}`);
      if (response.data && typeof response.data === 'object' && 'id' in response.data) return response.data;
      return MOCK_MOVIES.find(m => m.id === id);
    } catch {
      return MOCK_MOVIES.find(m => m.id === id);
    }
  },

  searchAll: async (query: string): Promise<{ movies: Movie[]; events: LiveEvent[] }> => {
    if (!query || query.trim().length < 2) {
      return { movies: [], events: [] };
    }
    const q = query.toLowerCase();
    try {
      const response = await apiClient.get<{ movies: Movie[]; events: LiveEvent[] }>('/events/search', { params: { q } });
      if (response.data && Array.isArray(response.data.movies) && Array.isArray(response.data.events)) {
        return response.data;
      }
      throw new Error('Invalid response structure');
    } catch {
      const movies = MOCK_MOVIES.filter(m => 
        m.title.toLowerCase().includes(q) || 
        m.genres.some(g => g.toLowerCase().includes(q)) ||
        m.cast.some(c => c.toLowerCase().includes(q))
      );
      const events = MOCK_LIVE_EVENTS.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.tags.some(t => t.toLowerCase().includes(q))
      );
      return { movies, events };
    }
  },

  getOffers: async (): Promise<Offer[]> => {
    try {
      const response = await apiClient.get<Offer[]>('/events/offers');
      if (Array.isArray(response.data)) return response.data;
      return MOCK_OFFERS;
    } catch {
      return MOCK_OFFERS;
    }
  },

  getCinemaChains: async (): Promise<CinemaChain[]> => {
    try {
      const response = await apiClient.get<CinemaChain[]>('/events/cinema-chains');
      if (Array.isArray(response.data)) return response.data;
      return MOCK_CINEMA_CHAINS;
    } catch {
      return MOCK_CINEMA_CHAINS;
    }
  }
};

// Analytics Service API mock
export const analyticsService = {
  trackClick: (eventName: string, metadata?: Record<string, unknown>) => {
    console.log(`[Analytics Service] Tracked Event: ${eventName}`, metadata);
  }
};
