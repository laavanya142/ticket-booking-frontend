export type SeatStatus = 'available' | 'reserved' | 'locked' | 'wheelchair';

export type SeatCategoryType = 'VIP Recliner' | 'Prime' | 'Classic';

export interface Seat {
  id: string; // e.g. "A1", "C12"
  row: string; // e.g. "A"
  number: number; // e.g. 1
  category: SeatCategoryType;
  price: number;
  status: SeatStatus;
  isAccessible?: boolean;
}

export interface SeatRow {
  rowLabel: string; // "A", "B", etc.
  category: SeatCategoryType;
  price: number;
  seats: Seat[];
}

export interface SeatLayoutData {
  showId: string;
  movieTitle: string;
  cinemaName: string;
  screenName: string;
  showTime: string;
  showDate: string;
  language: string;
  format: string;
  totalSeats: number;
  availableSeatsCount: number;
  rows: SeatRow[];
}

export interface SelectedSeatInfo {
  seatId: string;
  row: string;
  number: number;
  category: SeatCategoryType;
  price: number;
}

export interface SeatHoldPayload {
  showId: string;
  seatIds: string[];
}

export interface SeatHoldResponse {
  success: boolean;
  holdToken: string;
  expiresAt: string; // ISO String
  heldSeats: string[];
  totalBasePrice: number;
  convenienceFee: number;
  taxAmount: number;
  grandTotal: number;
}
