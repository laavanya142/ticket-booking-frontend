import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, LoginPayload, RegisterPayload, UpdateProfilePayload, ChangePasswordPayload } from '../types/auth.types';
import {
  login as apiLogin,
  register as apiRegister,
  logout as apiLogout,
  fetchProfile as apiFetchProfile,
  updateProfile as apiUpdateProfile,
  changePassword as apiChangePassword,
  INITIAL_MOCK_USER,
} from '../services/authApi';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  login: (phoneOrEmail: string, name?: string) => void;
  logout: () => void;
  loginUser: (payload: LoginPayload) => Promise<void>;
  registerUser: (payload: RegisterPayload) => Promise<void>;
  logoutUser: () => Promise<void>;
  updateUserProfile: (payload: UpdateProfilePayload) => Promise<void>;
  changeUserPassword: (payload: ChangePasswordPayload) => Promise<{ success: boolean; message: string }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(INITIAL_MOCK_USER);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = localStorage.getItem('cinepass_auth_token');
        if (storedToken) {
          const profile = await apiFetchProfile();
          setUser(profile);
        } else {
          // Default mock logged in state for demo
          setUser(INITIAL_MOCK_USER);
        }
      } catch {
        setUser(INITIAL_MOCK_USER);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const login = (phoneOrEmail: string) => {
    loginUser({ email: phoneOrEmail, password: 'password123' });
  };

  const logout = () => {
    logoutUser();
  };

  const loginUser = async (payload: LoginPayload) => {
    setIsLoading(true);
    try {
      const res = await apiLogin(payload);
      if (res.token) {
        localStorage.setItem('cinepass_auth_token', res.token);
      }
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const registerUser = async (payload: RegisterPayload) => {
    setIsLoading(true);
    try {
      const res = await apiRegister(payload);
      if (res.token) {
        localStorage.setItem('cinepass_auth_token', res.token);
      }
      setUser(res.user);
    } finally {
      setIsLoading(false);
    }
  };

  const logoutUser = async () => {
    setIsLoading(true);
    try {
      await apiLogout();
      localStorage.removeItem('cinepass_auth_token');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserProfile = async (payload: UpdateProfilePayload) => {
    const updated = await apiUpdateProfile(payload);
    setUser(updated);
  };

  const changeUserPassword = async (payload: ChangePasswordPayload) => {
    return await apiChangePassword(payload);
  };

  const refreshProfile = async () => {
    const p = await apiFetchProfile();
    setUser(p);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        login,
        logout,
        loginUser,
        registerUser,
        logoutUser,
        updateUserProfile,
        changeUserPassword,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
