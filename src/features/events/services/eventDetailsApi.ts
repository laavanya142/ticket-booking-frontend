import { apiClient } from '../../../services/apiClient';
import { MOCK_MOVIES, MOCK_LIVE_EVENTS } from '../../landing/data/mockData';
import { DetailedEventData, CinemaShowtimeVenue, CastMember } from '../types/eventDetails.types';
import { UnifiedEventItem } from '../types/events.types';
import { mapMovieToUnified, mapLiveEventToUnified } from './eventsApi';

// Sample Cast Generator for enrichments
const SAMPLE_CAST_LIST: CastMember[] = [
  { id: 'c1', name: 'Timothée Chalamet', role: 'Paul Atreides', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
  { id: 'c2', name: 'Zendaya', role: 'Chani', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
  { id: 'c3', name: 'Rebecca Ferguson', role: 'Lady Jessica', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop' },
  { id: 'c4', name: 'Javier Bardem', role: 'Stilgar', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
  { id: 'c5', name: 'Florence Pugh', role: 'Princess Irulan', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop' },
];

const MOCK_VENUES: CinemaShowtimeVenue[] = [
  {
    id: 'ven-1',
    cinemaName: 'PVR INOX Director’s Cut, Forum Mall',
    address: 'Koramangala 7th Block, Hosur Road, Bengaluru',
    distanceKm: 2.4,
    facilities: [
      { id: 'f1', label: 'Laser 4K Projection', iconName: 'screen' },
      { id: 'f2', label: 'Dolby Atmos 7.1', iconName: 'audio' },
      { id: 'f3', label: 'VIP Recliners', iconName: 'recline' },
      { id: 'f4', label: 'Gourmet Food & Beverage', iconName: 'food' },
      { id: 'f5', label: 'Valet Parking', iconName: 'parking' },
    ],
    slots: [
      { id: 'slot-101', time: '10:15 AM', format: 'IMAX 3D', language: 'English', priceMin: 280, priceMax: 450, availability: 'available', cancellationAvailable: true },
      { id: 'slot-102', time: '01:45 PM', format: 'IMAX 3D', language: 'English', priceMin: 320, priceMax: 550, availability: 'filling-fast', cancellationAvailable: true },
      { id: 'slot-103', time: '05:30 PM', format: 'IMAX 3D', language: 'English', priceMin: 380, priceMax: 650, availability: 'almost-full', cancellationAvailable: true },
      { id: 'slot-104', time: '09:00 PM', format: '4DX 3D', language: 'English', priceMin: 450, priceMax: 780, availability: 'filling-fast', cancellationAvailable: true },
    ],
  },
  {
    id: 'ven-2',
    cinemaName: 'Cinépolis Luxe, Nexus Mall',
    address: 'Bannerghatta Main Road, Arekere, Bengaluru',
    distanceKm: 4.8,
    facilities: [
      { id: 'f1', label: '4K Projection', iconName: 'screen' },
      { id: 'f2', label: 'Dolby Digital', iconName: 'audio' },
      { id: 'f3', label: 'Wheelchair Accessible', iconName: 'accessibility' },
      { id: 'f4', label: 'Food Court', iconName: 'food' },
    ],
    slots: [
      { id: 'slot-201', time: '11:00 AM', format: '2D', language: 'Hindi', priceMin: 180, priceMax: 280, availability: 'available', cancellationAvailable: true },
      { id: 'slot-202', time: '02:30 PM', format: '3D', language: 'English', priceMin: 220, priceMax: 350, availability: 'available', cancellationAvailable: true },
      { id: 'slot-203', time: '06:15 PM', format: '3D', language: 'English', priceMin: 250, priceMax: 400, availability: 'filling-fast', cancellationAvailable: true },
      { id: 'slot-204', time: '09:45 PM', format: '3D', language: 'Hindi', priceMin: 250, priceMax: 400, availability: 'available', cancellationAvailable: true },
    ],
  },
  {
    id: 'ven-3',
    cinemaName: 'Gopalan Grand Mall Cinemas',
    address: 'Old Madras Road, Near Benniganahalli Metro, Bengaluru',
    distanceKm: 6.1,
    facilities: [
      { id: 'f1', label: 'Digital Screen', iconName: 'screen' },
      { id: 'f2', label: 'Covered Parking', iconName: 'parking' },
    ],
    slots: [
      { id: 'slot-301', time: '12:00 PM', format: '2D', language: 'Telugu', priceMin: 150, priceMax: 220, availability: 'available', cancellationAvailable: true },
      { id: 'slot-302', time: '04:00 PM', format: '2D', language: 'Tamil', priceMin: 150, priceMax: 220, availability: 'filling-fast', cancellationAvailable: true },
      { id: 'slot-303', time: '08:00 PM', format: '2D', language: 'Hindi', priceMin: 180, priceMax: 250, availability: 'available', cancellationAvailable: true },
    ],
  },
];

export const buildMockDetailedEvent = (eventId: string): DetailedEventData => {
  // Check in Movies
  const movie = MOCK_MOVIES.find((m) => m.id === eventId);
  if (movie) {
    return {
      id: movie.id,
      title: movie.title,
      type: 'movie',
      category: 'movies',
      posterUrl: movie.posterUrl,
      bannerUrl: movie.bannerUrl,
      rating: movie.rating,
      votesCount: movie.votesCount,
      languages: movie.languages,
      formats: movie.formats,
      genres: movie.genres,
      durationMinutes: movie.durationMinutes,
      releaseDate: '15 Mar 2026',
      ageRating: movie.ageRating,
      synopsis: movie.description || `${movie.title} follows an epic cinematic narrative packed with stunning visual effects, intense drama, and award-winning musical scoring. Experience it in IMAX and Dolby Atmos.`,
      directorOrOrganizer: movie.director,
      cast: movie.cast?.map((name, idx) => ({
        id: `cast-${idx}`,
        name,
        role: idx % 2 === 0 ? 'Lead Role' : 'Supporting Role',
        imageUrl: SAMPLE_CAST_LIST[idx % SAMPLE_CAST_LIST.length].imageUrl,
      })) || SAMPLE_CAST_LIST,
      galleryImages: [
        movie.bannerUrl,
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop',
      ],
      trailerUrl: movie.trailerUrl,
      startingPrice: movie.startingPrice || 180,
      cityName: 'Bengaluru',
      venues: MOCK_VENUES,
      rawMovie: movie,
    };
  }

  // Check in Live Events
  const liveEvent = MOCK_LIVE_EVENTS.find((e) => e.id === eventId);
  if (liveEvent) {
    return {
      id: liveEvent.id,
      title: liveEvent.title,
      type: 'event',
      category: liveEvent.category,
      posterUrl: liveEvent.posterUrl,
      bannerUrl: liveEvent.bannerUrl,
      rating: liveEvent.rating,
      votesCount: liveEvent.votesCount,
      languages: ['English', 'Hindi'],
      formats: ['Live Arena', 'VIP Pass', 'Fan Pit'],
      genres: liveEvent.tags,
      dateRangeStr: liveEvent.dateStr,
      synopsis: `${liveEvent.title} live experience featuring ${liveEvent.artistOrTeams || 'star performers'}. Venue: ${liveEvent.venue}. Don't miss out on bookable seats and VIP access passes.`,
      directorOrOrganizer: liveEvent.artistOrTeams || 'Live Events Inc.',
      cast: [
        { id: 'p1', name: liveEvent.artistOrTeams || 'Main Performer', role: 'Headliner', imageUrl: liveEvent.posterUrl },
        { id: 'p2', name: 'Opening Band', role: 'Supporting Act', imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop' },
      ],
      galleryImages: [
        liveEvent.bannerUrl,
        'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop',
      ],
      startingPrice: liveEvent.startingPrice,
      cityName: liveEvent.cityName,
      venues: [
        {
          id: 'venue-arena-1',
          cinemaName: liveEvent.venue,
          address: `${liveEvent.venue}, ${liveEvent.cityName}`,
          facilities: [
            { id: 'f1', label: 'Stadium Seating', iconName: 'recline' },
            { id: 'f2', label: 'Surround Sound Stage', iconName: 'audio' },
            { id: 'f3', label: 'Food & Beer Counters', iconName: 'food' },
            { id: 'f4', label: 'Parking Available', iconName: 'parking' },
          ],
          slots: [
            { id: 'slot-event-1', time: '06:00 PM Onwards', format: 'VIP Access', language: 'English', priceMin: liveEvent.startingPrice, priceMax: liveEvent.startingPrice * 3, availability: 'filling-fast', cancellationAvailable: false },
          ],
        },
      ],
      rawEvent: liveEvent,
    };
  }

  // Fallback default
  const defaultMovie = MOCK_MOVIES[0];
  return buildMockDetailedEvent(defaultMovie.id);
};

// API Endpoint 1: GET /events/{eventId}
export const fetchEventDetailsApi = async (eventId: string): Promise<DetailedEventData> => {
  try {
    const response = await apiClient.get<DetailedEventData>(`/events/${eventId}`);
    if (response.data && typeof response.data === 'object' && response.data.id) {
      return response.data;
    }
    return buildMockDetailedEvent(eventId);
  } catch {
    return buildMockDetailedEvent(eventId);
  }
};

// API Endpoint 2: GET /events/{eventId}/recommendations
export const fetchRecommendedEventsApi = async (eventId: string): Promise<UnifiedEventItem[]> => {
  try {
    const response = await apiClient.get<UnifiedEventItem[]>(`/events/${eventId}/recommendations`);
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
    throw new Error('Fallback to mock recommendations');
  } catch {
    const current = buildMockDetailedEvent(eventId);
    let items: UnifiedEventItem[] = [];

    if (current.type === 'movie') {
      items = MOCK_MOVIES.filter((m) => m.id !== eventId).map(mapMovieToUnified);
    } else {
      items = MOCK_LIVE_EVENTS.filter((e) => e.id !== eventId).map(mapLiveEventToUnified);
    }

    if (items.length < 4) {
      items = [
        ...MOCK_MOVIES.map(mapMovieToUnified),
        ...MOCK_LIVE_EVENTS.map(mapLiveEventToUnified),
      ].filter((x) => x.id !== eventId);
    }

    return items.slice(0, 6);
  }
};
