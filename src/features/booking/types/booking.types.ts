export interface BookingSummaryData {
  bookingId: string;
  holdToken: string;
  eventId: string;
  eventTitle: string;
  eventPosterUrl: string;
  cinemaName: string;
  screenName: string;
  showTime: string;
  showDate: string;
  language: string;
  format: string;
  seats: {
    id: string;
    row: string;
    number: number;
    category: string;
    price: number;
  }[];
  seatCategorySummary: string;
  ticketQuantity: number;
  ticketPriceTotal: number;
  convenienceFee: number;
  taxAmount: number;
  discountAmount: number;
  appliedPromoCode?: string;
  grandTotal: number;
  expiresAt: string; // ISO timestamp
}

export interface PromoValidationResult {
  valid: boolean;
  code: string;
  discountAmount: number;
  message: string;
}

export interface CreateBookingPayload {
  holdToken: string;
  eventId: string;
  showId: string;
  seats: string[];
  promoCode?: string;
}
