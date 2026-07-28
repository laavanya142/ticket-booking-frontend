import { apiClient } from '../../../services/apiClient';
import {
  PaymentSessionDetails,
  ProcessPaymentPayload,
  PaymentProcessResult,
} from '../types/payment.types';

export const generateMockPaymentSession = (bookingId: string): PaymentSessionDetails => {
  return {
    sessionId: `PAY-SESS-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    bookingId: bookingId || 'BKG-77123',
    amountPayable: 716,
    currency: 'INR',
    eventTitle: 'Dune: Part Two',
    cinemaName: 'PVR INOX Director’s Cut, Forum Mall',
    seatsSummary: 'Prime — Seats H8, H9 (2 Tickets)',
    showTime: 'Today, 27 Jul • 05:30 PM',
    expiresAt: new Date(Date.now() + 6 * 60 * 1000).toISOString(), // 6 minutes remaining
    savedMethods: [
      {
        id: 'sm1',
        type: 'card',
        label: 'HDFC Bank Credit Card',
        subLabel: '•••• •••• •••• 4092',
        isDefault: true,
      },
      {
        id: 'sm2',
        type: 'upi',
        label: 'Google Pay UPI',
        subLabel: 'alex@okicici',
      },
    ],
  };
};

/**
 * Placeholder Endpoint 1: POST /payments/session/create
 * Creates a payment gateway checkout session for a given booking ID
 */
export const createPaymentSession = async (bookingId: string): Promise<PaymentSessionDetails> => {
  try {
    const response = await apiClient.post<PaymentSessionDetails>('/payments/session/create', { bookingId });
    if (response.data && response.data.sessionId) {
      return response.data;
    }
    return generateMockPaymentSession(bookingId);
  } catch {
    return generateMockPaymentSession(bookingId);
  }
};

/**
 * Placeholder Endpoint 2: GET /payments/session/{sessionId}
 * Retrieves active payment session information
 */
export const fetchPaymentSessionDetails = async (sessionId: string): Promise<PaymentSessionDetails> => {
  try {
    const response = await apiClient.get<PaymentSessionDetails>(`/payments/session/${sessionId}`);
    if (response.data && response.data.sessionId) {
      return response.data;
    }
    return generateMockPaymentSession('BKG-77123');
  } catch {
    return generateMockPaymentSession('BKG-77123');
  }
};

/**
 * Placeholder Endpoint 3: POST /payments/process
 * Submits transaction to payment gateway (simulates 2.5s network processing)
 */
export const processPayment = async (payload: ProcessPaymentPayload): Promise<PaymentProcessResult> => {
  try {
    const response = await apiClient.post<PaymentProcessResult>('/payments/process', payload);
    if (response.data && response.data.transactionId) {
      return response.data;
    }
    throw new Error('Fallback mock payment processing');
  } catch {
    // Simulate payment gateway delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Simulate occasional card failure for validation if invalid test CVV entered
    if (payload.cardDetails?.cvv === '000') {
      return {
        success: false,
        transactionId: `TXN-FAIL-${Date.now()}`,
        bookingId: payload.bookingId,
        paymentMethod: payload.method,
        amountPaid: 0,
        timestamp: new Date().toISOString(),
        failureReason: 'Transaction declined by issuing bank (3D Secure authentication failed).',
      };
    }

    return {
      success: true,
      transactionId: `TXN-${Math.floor(100000000 + Math.random() * 900000000)}`,
      bookingId: payload.bookingId,
      paymentMethod: payload.method,
      amountPaid: 716,
      timestamp: new Date().toISOString(),
    };
  }
};

/**
 * Placeholder Endpoint 4: POST /payments/verify
 * Verifies transaction signature status with Payment Gateway server
 */
export const verifyPayment = async (transactionId: string): Promise<{ verified: boolean; status: string }> => {
  try {
    const response = await apiClient.post<{ verified: boolean; status: string }>('/payments/verify', { transactionId });
    return response.data;
  } catch {
    return {
      verified: true,
      status: 'SUCCESS',
    };
  }
};

/**
 * Placeholder Endpoint 5: POST /payments/cancel
 * Aborts current payment checkout session
 */
export const cancelPayment = async (sessionId: string): Promise<{ success: boolean }> => {
  try {
    const response = await apiClient.post<{ success: boolean }>(`/payments/session/${sessionId}/cancel`);
    return response.data;
  } catch {
    return { success: true };
  }
};
