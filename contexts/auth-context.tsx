import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

export type UserProfile = {
  fullName: string;
  role: string;
  program: string;
  srCode: string;
  institutionalEmail: string;
  dateOfBirth: string;
  location: string;
};

const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Kristine P. De Torres',
  role: 'Developer',
  program: 'BSIT - HealthNode Portal',
  srCode: '23-74163',
  institutionalEmail: '23-74163@g.batstate-u.edu.ph',
  dateOfBirth: 'September 3, 2004',
  location: 'Nasugbu, Batangas, Philippines',
};

type AuthContextValue = {
  isAuthenticated: boolean;
  user: UserProfile;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      user: DEFAULT_PROFILE,
      login: () => setIsAuthenticated(true),
      logout: () => setIsAuthenticated(false),
    }),
    [isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
