'use client';

import { createContext, useContext, useMemo } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useSession } from 'next-auth/react';

interface AuthContextType {
  user: {
    id: string;
    name: string | null;
    email: string;
    role: string;
    firstName: string;
    lastName: string;
    phoneNumber: string | null;
    address: string | null;
    avatarUrl?: string | null;
    referralCode: string;
    points: number;
    wallet?: {
      balance: number;
    } | null;
  } | null;
  token: string | null; // Keep token for internal use, though NextAuth handles primary session
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const customAuth = useAuth(); // Custom hook for login/register API calls
  const { data: session, status } = useSession(); // NextAuth session

  const isLoading = status === 'loading';

  const user = useMemo(() => {
    if (!session?.user) return null;
    return {
      id: session.user.id,
      name: session.user.name || null,
      email: session.user.email,
      role: session.user.role,
      firstName: session.user.firstName || '',
      lastName: session.user.lastName || '',
      phoneNumber: session.user.phoneNumber || '',
      address: session.user.address || null,
      avatarUrl: session.user.avatarUrl,
      referralCode: session.user.referralCode || '',
      points: session.user.points || 0,
      wallet: session.user.wallet,
    };
  }, [session]);

  // Token is managed by NextAuth, but keep a reference if customAuth needs it
  const token = session?.accessToken || null; 

  const contextValue = {
    user,
    token,
    isLoading,
    login: customAuth.login,
    register: customAuth.register,
    logout: customAuth.logout,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
} 