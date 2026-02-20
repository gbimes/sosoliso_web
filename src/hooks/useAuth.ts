import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface User {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  role: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: string | null;
  referralCode: string;
  points: number;
  wallet?: {
    balance: number;
  };
}

export function useAuth() {
  const router = useRouter();

  const login = useCallback(async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      toast.success('Login successful!');
      router.push('/dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed');
      throw error;
    }
  }, [router]);

  const register = useCallback(async (userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      toast.success('Registration successful!');
      router.push('/auth/login');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Registration failed');
      throw error;
    }
  }, [router]);

  const logout = useCallback(() => {
    // NextAuth.js handles session clearing on sign out
    // For a custom logout (e.g., clearing local storage), add logic here if needed
    toast.success('Logged out successfully.');
    router.push('/auth/login');
  }, [router]);

  return {
    login,
    register,
    logout,
  };
} 