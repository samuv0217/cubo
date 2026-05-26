"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type UserRole = 'worker' | 'client' | 'company' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  city?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

export const DEMO_USERS: Record<UserRole, User> = {
  worker: { id: 'w1', name: 'Carlos Mendoza', email: 'carlos@cubo.co', role: 'worker', phone: '3001234567', city: 'Bogota' },
  client: { id: 'c1', name: 'Maria Torres', email: 'maria@cubo.co', role: 'client', phone: '3109876543', city: 'Medellin' },
  company: { id: 'co1', name: 'Constructora ABC', email: 'abc@cubo.co', role: 'company', phone: '6012345678', city: 'Bogota' },
  admin: { id: 'a1', name: 'Admin Cubo', email: 'admin@cubo.co', role: 'admin', phone: '3001111111', city: 'Bogota' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('cubo_user');
      if (stored) setUser(JSON.parse(stored));
    } catch (e) {}
  }, []);

  const login = (_e: string, _p: string, role: UserRole = 'client') => {
    const u = DEMO_USERS[role];
    setUser(u);
    localStorage.setItem('cubo_user', JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cubo_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
