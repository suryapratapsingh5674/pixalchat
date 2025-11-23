import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { getStoredUser, updateStoredUser } from '../utils/storage';

interface UserContextType {
  user: User;
  updateUser: (updates: Partial<User>) => void;
  refreshUser: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(getStoredUser());

  const refreshUser = () => {
    setUser(getStoredUser());
  };

  const updateUser = (updates: Partial<User>) => {
    const updatedUser = updateStoredUser(updates);
    setUser(updatedUser);
  };

  return (
    <UserContext.Provider value={{ user, updateUser, refreshUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
