import { apiClient } from '../../../services/apiClient';
import {
  UserProfile,
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  UpdateProfilePayload,
  ChangePasswordPayload,
  AuthResponse,
} from '../types/auth.types';

export const INITIAL_MOCK_USER: UserProfile = {
  id: 'USR-882190',
  name: 'Laavanya B.',
  email: 'laavanyab145@gmail.com',
  phone: '+91 98765 43210',
  avatarUrl: '',
  memberTier: 'Cinephile VIP',
  city: 'Mumbai',
  joinedDate: 'January 2024',
  stats: {
    totalBookings: 6,
    upcomingBookings: 2,
    completedBookings: 3,
    cancelledBookings: 1,
    totalSpent: 3840,
    favoriteGenre: 'Sci-Fi / Action',
  },
};

// In-memory mock storage state
let currentUserState: UserProfile | null = { ...INITIAL_MOCK_USER };

/**
 * Placeholder Endpoint 1: POST /auth/login
 * Authenticates user credentials with Spring Boot Auth Service
 */
export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>('/auth/login', payload);
    if (response.data && response.data.user) {
      currentUserState = response.data.user;
      return response.data;
    }
    throw new Error('Invalid response');
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 600));

    currentUserState = {
      ...INITIAL_MOCK_USER,
      email: payload.email || INITIAL_MOCK_USER.email,
    };

    return {
      token: 'mock-jwt-bearer-token-xyz-12345',
      user: currentUserState,
      message: 'Login successful.',
    };
  }
};

/**
 * Placeholder Endpoint 2: POST /auth/register
 * Registers new user account with Spring Boot Auth Service
 */
export const register = async (payload: RegisterPayload): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>('/auth/register', payload);
    if (response.data && response.data.user) {
      currentUserState = response.data.user;
      return response.data;
    }
    throw new Error('Invalid response');
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 700));

    currentUserState = {
      id: `USR-${Math.floor(100000 + Math.random() * 900000)}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone || '+91 99000 00000',
      avatarUrl: '',
      memberTier: 'Cinephile Club',
      city: payload.city || 'Mumbai',
      joinedDate: 'July 2026',
      stats: {
        totalBookings: 0,
        upcomingBookings: 0,
        completedBookings: 0,
        cancelledBookings: 0,
        totalSpent: 0,
        favoriteGenre: 'General',
      },
    };

    return {
      token: 'mock-jwt-bearer-token-new-user-789',
      user: currentUserState,
      message: 'Registration successful! Account created.',
    };
  }
};

/**
 * Placeholder Endpoint 3: POST /auth/logout
 * Invalidates JWT session with Spring Boot Auth Service
 */
export const logout = async (): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; message: string }>('/auth/logout');
    currentUserState = null;
    return response.data;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 300));
    currentUserState = null;
    return {
      success: true,
      message: 'Logged out successfully.',
    };
  }
};

/**
 * Placeholder Endpoint 4: POST /auth/forgot-password
 * Triggers password reset email token via Spring Boot Mailer
 */
export const forgotPassword = async (payload: ForgotPasswordPayload): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; message: string }>('/auth/forgot-password', payload);
    return response.data;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      success: true,
      message: `Password reset instructions sent to ${payload.email}. Check your inbox.`,
    };
  }
};

/**
 * Placeholder Endpoint 5: POST /auth/reset-password
 * Verifies reset token and updates password in backend DB
 */
export const resetPassword = async (payload: ResetPasswordPayload): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; message: string }>('/auth/reset-password', payload);
    return response.data;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      success: true,
      message: 'Your password has been successfully reset. Please log in with your new password.',
    };
  }
};

/**
 * Placeholder Endpoint 6: GET /auth/profile
 * Fetches authenticated user profile
 */
export const fetchProfile = async (): Promise<UserProfile> => {
  try {
    const response = await apiClient.get<UserProfile>('/auth/profile');
    if (response.data && response.data.id) {
      currentUserState = response.data;
      return response.data;
    }
    return currentUserState || INITIAL_MOCK_USER;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return currentUserState || INITIAL_MOCK_USER;
  }
};

/**
 * Placeholder Endpoint 7: PUT /auth/profile
 * Updates user profile details in Spring Boot database
 */
export const updateProfile = async (payload: UpdateProfilePayload): Promise<UserProfile> => {
  try {
    const response = await apiClient.put<UserProfile>('/auth/profile', payload);
    if (response.data && response.data.id) {
      currentUserState = response.data;
      return response.data;
    }
    throw new Error('Invalid profile update');
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (currentUserState) {
      currentUserState = {
        ...currentUserState,
        ...payload,
      };
    }
    return currentUserState || INITIAL_MOCK_USER;
  }
};

/**
 * Placeholder Endpoint 8: POST /auth/change-password
 * Changes current user password in Spring Boot Auth Service
 */
export const changePassword = async (payload: ChangePasswordPayload): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await apiClient.post<{ success: boolean; message: string }>('/auth/change-password', payload);
    return response.data;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (payload.newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }
    return {
      success: true,
      message: 'Password changed successfully!',
    };
  }
};
