export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'wallet';

export interface PaymentSessionDetails {
  sessionId: string;
  bookingId: string;
  amountPayable: number;
  currency: string;
  eventTitle: string;
  cinemaName: string;
  seatsSummary: string;
  showTime: string;
  expiresAt: string;
  savedMethods: {
    id: string;
    type: 'card' | 'upi';
    label: string;
    subLabel: string;
    isDefault?: boolean;
  }[];
}

export interface ProcessPaymentPayload {
  sessionId: string;
  bookingId: string;
  method: PaymentMethodType;
  upiId?: string;
  cardDetails?: {
    cardNumber: string;
    cardHolder: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
    saveCard?: boolean;
  };
  bankCode?: string;
  walletProvider?: string;
  savedMethodId?: string;
}

export interface PaymentProcessResult {
  success: boolean;
  transactionId: string;
  bookingId: string;
  paymentMethod: PaymentMethodType;
  amountPaid: number;
  timestamp: string;
  failureReason?: string;
}
