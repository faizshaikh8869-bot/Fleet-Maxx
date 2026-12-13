import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { AuthUser } from '@/services/api';

type AuthContextValue = {
  user: AuthUser | null;
  signIn: (user: AuthUser) => void;
  signOut: () => void;
  updateName: (name: string) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      signIn: (next) => setUser(next),
      signOut: () => setUser(null),
      updateName: (name) =>
        setUser((prev) => (prev ? { ...prev, name } : prev)),
    }),
    [user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
