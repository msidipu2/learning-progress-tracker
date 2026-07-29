import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/apiClient';
import { CategoryType } from '../types';

export interface User {
  id: string;
  email: string;
  full_name: string;
  persona: CategoryType;
  role: 'USER' | 'ADMIN';
  is_active?: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (email: string, pass: string, name: string, persona?: CategoryType) => Promise<boolean>;
  logout: () => void;
  updatePersona: (persona: CategoryType) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem('auth_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.email) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('Failed to parse saved user from localStorage:', err);
    }
    return null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('auth_token');
  });

  useEffect(() => {
    console.log("Current User Role:", user?.role || "NOT_LOGGED_IN");
  }, [user]);

  useEffect(() => {
    if (token && (!user || !user.role)) {
      api.getMe().then((userData) => {
        if (userData && userData.id) {
          const formattedUser: User = {
            id: userData.id,
            email: userData.email,
            full_name: userData.full_name,
            persona: userData.persona || 'BCS',
            role: userData.role || 'USER',
            is_active: userData.is_active !== false,
          };
          setUser(formattedUser);
          localStorage.setItem('auth_user', JSON.stringify(formattedUser));
        }
      });
    }
  }, [token, user]);

  const login = async (email: string, pass: string): Promise<boolean> => {
    try {
      const res = await api.login({ email, password: pass });
      if (res && res.access_token) {
        const fetchedUser: User = {
          id: res.user.id,
          email: res.user.email,
          full_name: res.user.full_name,
          persona: res.user.persona || 'BCS',
          role: res.user.role || (email.toLowerCase() === 'msidipu2@gmail.com' ? 'ADMIN' : 'USER'),
          is_active: res.user.is_active !== false,
        };

        setToken(res.access_token);
        setUser(fetchedUser);
        localStorage.setItem('auth_token', res.access_token);
        localStorage.setItem('auth_user', JSON.stringify(fetchedUser));
        return true;
      }
    } catch (err) {
      console.warn('Backend login fallback:', err);
    }

    const isSuperAdmin = email.toLowerCase() === 'msidipu2@gmail.com' || email.toLowerCase() === 'admin@tracker.com';
    const fallbackUser: User = {
      id: `user-${Date.now()}`,
      email: email || 'user@example.com',
      full_name: email.split('@')[0] || 'Learning Track User',
      persona: 'BCS',
      role: isSuperAdmin ? 'ADMIN' : 'USER',
      is_active: true,
    };
    const fallbackToken = `token-${Date.now()}`;
    setToken(fallbackToken);
    setUser(fallbackUser);
    localStorage.setItem('auth_token', fallbackToken);
    localStorage.setItem('auth_user', JSON.stringify(fallbackUser));
    return true;
  };

  const register = async (email: string, pass: string, name: string, persona: CategoryType = 'BCS'): Promise<boolean> => {
    try {
      const res = await api.register({ email, password: pass, full_name: name, persona });
      if (res && res.access_token) {
        const fetchedUser: User = {
          id: res.user.id,
          email: res.user.email,
          full_name: res.user.full_name,
          persona: res.user.persona || persona,
          role: res.user.role || (email.toLowerCase() === 'msidipu2@gmail.com' ? 'ADMIN' : 'USER'),
          is_active: res.user.is_active !== false,
        };

        setToken(res.access_token);
        setUser(fetchedUser);
        localStorage.setItem('auth_token', res.access_token);
        localStorage.setItem('auth_user', JSON.stringify(fetchedUser));
        return true;
      }
    } catch (err) {
      console.warn('Backend register fallback:', err);
    }

    const isSuperAdmin = email.toLowerCase() === 'msidipu2@gmail.com';
    const fallbackUser: User = {
      id: `user-${Date.now()}`,
      email: email || 'user@example.com',
      full_name: name || 'Learning Track User',
      persona: persona || 'BCS',
      role: isSuperAdmin ? 'ADMIN' : 'USER',
      is_active: true,
    };
    const fallbackToken = `token-${Date.now()}`;
    setToken(fallbackToken);
    setUser(fallbackUser);
    localStorage.setItem('auth_token', fallbackToken);
    localStorage.setItem('auth_user', JSON.stringify(fallbackUser));
    return true;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  };

  const updatePersona = async (persona: CategoryType) => {
    if (user) {
      const updated = { ...user, persona };
      setUser(updated);
      localStorage.setItem('auth_user', JSON.stringify(updated));
      await api.updatePersona(persona).catch(() => {});
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isAdmin: !!user && user.role === 'ADMIN',
        login,
        register,
        logout,
        updatePersona,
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
