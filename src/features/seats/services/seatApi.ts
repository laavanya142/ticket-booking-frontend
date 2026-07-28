import { apiClient } from '../../../services/apiClient';
import { SeatLayoutData, SeatRow, Seat, SeatHoldPayload, SeatHoldResponse } from '../types/seats.types';

export const generateMockSeatLayout = (showId: string): SeatLayoutData => {
  const rowsConfig: { row: string; category: 'VIP Recliner' | 'Prime' | 'Classic'; price: number; seatCount: number }[] = [
    { row: 'K', category: 'VIP Recliner', price: 550, seatCount: 10 },
    { row: 'J', category: 'VIP Recliner', price: 550, seatCount: 10 },
    { row: 'H', category: 'Prime', price: 320, seatCount: 14 },
    { row: 'G', category: 'Prime', price: 320, seatCount: 14 },
    { row: 'F', category: 'Prime', price: 320, seatCount: 14 },
    { row: 'E', category: 'Prime', price: 320, seatCount: 14 },
    { row: 'D', category: 'Classic', price: 220, seatCount: 16 },
    { row: 'C', category: 'Classic', price: 220, seatCount: 16 },
    { row: 'B', category: 'Classic', price: 220, seatCount: 16 },
    { row: 'A', category: 'Classic', price: 220, seatCount: 16 },
  ];

  // Specific deterministic reserved and locked seats
  const reservedIds = new Set(['K3', 'K4', 'J5', 'J6', 'H7', 'H8', 'H9', 'G3', 'G4', 'E10', 'E11', 'D5', 'D6', 'B8', 'A1', 'A2']);
  const lockedIds = new Set(['K8', 'G12', 'F6', 'C7', 'C8']);
  const wheelchairIds = new Set(['A3', 'A4', 'B3', 'B4']);

  let totalCount = 0;
  let availableCount = 0;

  const rows: SeatRow[] = rowsConfig.map((config) => {
    const seats: Seat[] = [];
    for (let i = 1; i <= config.seatCount; i++) {
      const seatId = `${config.row}${i}`;
      totalCount++;

      let status: Seat['status'] = 'available';
      if (reservedIds.has(seatId)) {
        status = 'reserved';
      } else if (lockedIds.has(seatId)) {
        status = 'locked';
      } else if (wheelchairIds.has(seatId)) {
        status = 'wheelchair';
        availableCount++;
      } else {
        availableCount++;
      }

      seats.push({
        id: seatId,
        row: config.row,
        number: i,
        category: config.category,
        price: config.price,
        status,
        isAccessible: wheelchairIds.has(seatId),
      });
    }

    return {
      rowLabel: config.row,
      category: config.category,
      price: config.price,
      seats,
    };
  });

  return {
    showId,
    movieTitle: 'Dune: Part Two',
    cinemaName: 'PVR INOX Director’s Cut, Forum Mall',
    screenName: 'Screen 1 (IMAX Laser)',
    showTime: '05:30 PM',
    showDate: 'Today, 27 Jul',
    language: 'English',
    format: 'IMAX 3D',
    totalSeats: totalCount,
    availableSeatsCount: availableCount,
    rows,
  };
};

/**
 * Endpoint 1: GET /shows/{showId}/seats
 */
export const fetchSeatLayoutApi = async (showId: string): Promise<SeatLayoutData> => {
  try {
    const response = await apiClient.get<SeatLayoutData>(`/shows/${showId}/seats`);
    if (response.data && Array.isArray(response.data.rows) && response.data.rows.length > 0) {
      return response.data;
    }
    return generateMockSeatLayout(showId);
  } catch {
    return generateMockSeatLayout(showId);
  }
};

/**
 * Endpoint 2: POST /shows/{showId}/hold-seats
 */
export const holdSeatsApi = async (payload: SeatHoldPayload): Promise<SeatHoldResponse> => {
  try {
    const response = await apiClient.post<SeatHoldResponse>(`/shows/${payload.showId}/hold-seats`, payload);
    if (response.data && response.data.holdToken) {
      return response.data;
    }
    throw new Error('Fallback to mock hold token');
  } catch {
    const totalBasePrice = payload.seatIds.reduce((sum, id) => {
      // Mock calculation: 300 per seat average if lookup unavailable
      return sum + 320;
    }, 0);
    const convenienceFee = Math.round(totalBasePrice * 0.1);
    const taxAmount = Math.round(convenienceFee * 0.18);

    return {
      success: true,
      holdToken: `HOLD-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes from now
      heldSeats: payload.seatIds,
      totalBasePrice,
      convenienceFee,
      taxAmount,
      grandTotal: totalBasePrice + convenienceFee + taxAmount,
    };
  }
};

/**
 * Endpoint 3: POST /shows/{showId}/release-seats
 */
export const releaseSeatsApi = async (holdToken: string): Promise<{ success: boolean }> => {
  try {
    const response = await apiClient.post<{ success: boolean }>(`/shows/release-seats`, { holdToken });
    return response.data;
  } catch {
    return { success: true };
  }
};
