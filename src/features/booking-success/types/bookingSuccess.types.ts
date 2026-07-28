export interface BookingConfirmationData {
  bookingId: string;
  transactionId: string;
  paymentMethod: string;
  amountPaid: number;
  paidAt: string; // ISO string
  eventTitle: string;
  eventPosterUrl: string;
  cinemaName: string;
  screenName: string;
  showDate: string;
  showTime: string;
  seats: string[];
  ticketQuantity: number;
  seatCategory: string;
  qrCodeUrl: string;
  userEmail: string;
  userPhone: string;
  notifications: {
    emailSent: boolean;
    smsSent: boolean;
    pushNotificationSent: boolean;
  };
}

export interface ResendConfirmationPayload {
  bookingId: string;
  email?: string;
  phone?: string;
}
