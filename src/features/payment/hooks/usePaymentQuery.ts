import { useQuery, useMutation } from '@tanstack/react-query';
import {
  PaymentSessionDetails,
  ProcessPaymentPayload,
  PaymentProcessResult,
} from '../types/payment.types';
import {
  fetchPaymentSessionDetails,
  processPayment,
  verifyPayment,
  cancelPayment,
} from '../services/paymentApi';

export const usePaymentSessionQuery = (sessionId?: string) => {
  return useQuery<PaymentSessionDetails, Error>({
    queryKey: ['payment-session', sessionId],
    queryFn: () => fetchPaymentSessionDetails(sessionId || 'SESS-DEFAULT'),
    enabled: Boolean(sessionId),
    staleTime: 1000 * 30, // 30 seconds
  });
};

export const useProcessPaymentMutation = () => {
  return useMutation<PaymentProcessResult, Error, ProcessPaymentPayload>({
    mutationFn: (payload) => processPayment(payload),
  });
};

export const useVerifyPaymentMutation = () => {
  return useMutation<{ verified: boolean; status: string }, Error, string>({
    mutationFn: (transactionId) => verifyPayment(transactionId),
  });
};

export const useCancelPaymentMutation = () => {
  return useMutation<{ success: boolean }, Error, string>({
    mutationFn: (sessionId) => cancelPayment(sessionId),
  });
};
