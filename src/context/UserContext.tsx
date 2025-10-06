import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface UserContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  updateCredits: (amount: number) => void;
  spendCredits: (amount: number) => boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for existing user in localStorage
    const savedUser = localStorage.getItem('reelscript_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string) => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      displayName: email.split('@')[0],
      creditsRemaining: 10, // 10 free transcripts
      createdAt: new Date(),
      subscriptionTier: 'free'
    };
    setUser(newUser);
    localStorage.setItem('reelscript_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('reelscript_user');
  };

  const updateCredits = (amount: number) => {
    if (user) {
      const updatedUser = { ...user, creditsRemaining: user.creditsRemaining + amount };
      setUser(updatedUser);
      localStorage.setItem('reelscript_user', JSON.stringify(updatedUser));
    }
  };

  const spendCredits = (amount: number): boolean => {
    if (user && user.creditsRemaining >= amount) {
      const updatedUser = { ...user, creditsRemaining: user.creditsRemaining - amount };
      setUser(updatedUser);
      localStorage.setItem('reelscript_user', JSON.stringify(updatedUser));
      return true;
    }
    return false;
  };

  return (
    <UserContext.Provider value={{ user, login, logout, updateCredits, spendCredits }}>
      {children}
    </UserContext.Provider>
  );
}