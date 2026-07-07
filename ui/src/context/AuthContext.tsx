import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { UserSession } from '../types';
import { AuthService } from '../services';

interface AuthContextType {
  user: UserSession | null;
  isAuthenticated: boolean;
  isStaff: boolean;
  login: (user: UserSession, token?: string) => void;
  logout: () => void;
  updateUser: (user: Partial<UserSession>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(() => {
    // Initialize from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (err) {
        localStorage.removeItem('user');
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    const verifyToken = async () => {
      const savedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      if (savedUser && token) {
        try {
          await AuthService.verify();
        } catch (err: any) {
          console.error('Failed to verify session token:', err);
          // If the error is a network error (e.g. backend down), do not log out.
          // Otherwise, clear the invalid session.
          const isNetworkError = err.message && (
            err.message.includes('fetch') || 
            err.message.includes('Network') ||
            err.message.includes('Failed to') ||
            err.message.includes('Failed to fetch')
          );
          if (!isNetworkError) {
            logout();
          }
        }
      }
    };
    verifyToken();
  }, []);

  const login = (newUser: UserSession, token?: string) => {
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    if (token) {
      localStorage.setItem('token', token);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const updateUser = (updates: Partial<UserSession>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isStaff: user?.userType === 'STAFF',
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
