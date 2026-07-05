import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types';

interface AuthContextProps {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, role?: User['role']) => Promise<boolean>;
  register: (fullName: string, email: string, phone: string, role?: User['role']) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updatedData: Partial<User>) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

const DEFAULT_MOCK_USER: User = {
  id: 'OW-201',
  fullName: 'Kofi Mensah',
  email: 'kofi.mensah@maplot.gov.gh',
  phone: '+233 24 123 4567',
  role: 'Citizen',
  photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  joinedDate: '2024-03-12'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Load from local storage if available
    const savedUser = localStorage.getItem('lovms_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      // Set default mock user to make dashboard accessible out-of-the-box
      localStorage.setItem('lovms_user', JSON.stringify(DEFAULT_MOCK_USER));
      setUser(DEFAULT_MOCK_USER);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, role: User['role'] = 'Citizen'): Promise<boolean> => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Try to find if user exists in mock storage or create a dynamic one
    const newUser: User = {
      id: 'OW-' + Math.floor(Math.random() * 1000),
      fullName: email.split('@')[0].replace('.', ' ').toUpperCase(),
      email,
      phone: '+233 24 000 0000',
      role: role,
      photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      joinedDate: new Date().toISOString().split('T')[0]
    };

    localStorage.setItem('lovms_user', JSON.stringify(newUser));
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const register = async (fullName: string, email: string, phone: string, role: User['role'] = 'Citizen'): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newUser: User = {
      id: 'OW-' + Math.floor(Math.random() * 1000),
      fullName,
      email,
      phone,
      role: role,
      photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      joinedDate: new Date().toISOString().split('T')[0]
    };

    localStorage.setItem('lovms_user', JSON.stringify(newUser));
    setUser(newUser);
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('lovms_user');
    setUser(null);
  };

  const updateProfile = (updatedData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updatedData };
      localStorage.setItem('lovms_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
