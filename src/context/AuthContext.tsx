import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, _password: string) => Promise<boolean>;
  register: (name: string, email: string, _password: string) => Promise<boolean>;
  logout: () => void;
  addPurchasedBook: (bookId: string) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Amina Uwase',
    email: 'amina@example.com',
    purchasedBooks: ['1', '2', '3'],
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    const found = MOCK_USERS.find((u) => u.email === email);
    if (found) {
      setUser(found);
      return true;
    }
    // For demo, any valid email/password combo works
    if (email && _password.length >= 6) {
      const newUser: User = {
        id: `u${Date.now()}`,
        name: email.split('@')[0],
        email,
        purchasedBooks: [],
      };
      setUser(newUser);
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, _password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      purchasedBooks: [],
    };
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  const addPurchasedBook = (bookId: string) => {
    if (!user) return;
    const updated = {
      ...user,
      purchasedBooks: [...new Set([...user.purchasedBooks, bookId])],
    };
    setUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        addPurchasedBook,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
