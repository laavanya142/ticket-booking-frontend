import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LocationProvider } from './context/LocationContext';
import { AuthProvider } from './features/auth/context/AuthContext';
import { PageSkeleton } from './components/common/PageSkeleton';

// Route-based lazy loading for pages
const LandingPage = lazy(() => import('./features/landing/pages/LandingPage').then(m => ({ default: m.LandingPage })));
const EventsListingPage = lazy(() => import('./features/events/pages/EventsListingPage').then(m => ({ default: m.EventsListingPage })));
const EventDetailsPage = lazy(() => import('./features/events/pages/EventDetailsPage').then(m => ({ default: m.EventDetailsPage })));
const SeatSelectionPage = lazy(() => import('./features/seats/pages/SeatSelectionPage').then(m => ({ default: m.SeatSelectionPage })));
const BookingSummaryPage = lazy(() => import('./features/booking/pages/BookingSummaryPage').then(m => ({ default: m.BookingSummaryPage })));
const PaymentPage = lazy(() => import('./features/payment/pages/PaymentPage').then(m => ({ default: m.PaymentPage })));
const BookingSuccessPage = lazy(() => import('./features/booking-success/pages/BookingSuccessPage').then(m => ({ default: m.BookingSuccessPage })));
const BookingHistoryPage = lazy(() => import('./features/booking-history/pages/BookingHistoryPage').then(m => ({ default: m.BookingHistoryPage })));
const LoginPage = lazy(() => import('./features/auth/pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./features/auth/pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('./features/auth/pages/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('./features/auth/pages/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));
const ProfilePage = lazy(() => import('./features/auth/pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const AdminDashboardPage = lazy(() => import('./features/admin/pages/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LocationProvider>
        <AuthProvider>
          <BrowserRouter>
            <Suspense fallback={<PageSkeleton />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/events" element={<EventsListingPage />} />
                <Route path="/events/:eventId" element={<EventDetailsPage />} />
                <Route path="/events/:eventId/seats" element={<SeatSelectionPage />} />
                <Route path="/seats" element={<SeatSelectionPage />} />
                <Route path="/events/:eventId/booking" element={<BookingSummaryPage />} />
                <Route path="/booking-summary" element={<BookingSummaryPage />} />
                <Route path="/events/:eventId/payment" element={<PaymentPage />} />
                <Route path="/payment" element={<PaymentPage />} />
                <Route path="/events/:eventId/success" element={<BookingSuccessPage />} />
                <Route path="/booking-success" element={<BookingSuccessPage />} />
                <Route path="/booking-history" element={<BookingHistoryPage />} />
                <Route path="/dashboard" element={<BookingHistoryPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="*" element={<LandingPage />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </LocationProvider>
    </QueryClientProvider>
  );
}
