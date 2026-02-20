import { DefaultSession } from 'next-auth';
import { Wallet } from '@prisma/client';

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
    user: {
      id: string;
      role: string;
      firstName: string;
      lastName: string;
      phoneNumber: string;
      address: string | null;
      avatarUrl: string | null;
      wallet: Wallet | null;
      referralCode: string;
      points: number;
      createdAt?: string;
      lastLoginAt?: string | null;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    role: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    address: string | null;
    avatarUrl: string | null;
    wallet: Wallet | null;
    referralCode: string;
    points: number;
    createdAt?: Date;
    lastLoginAt?: Date | null;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    address: string | null;
    avatarUrl: string | null;
    wallet: Wallet | null;
    referralCode: string;
    points: number;
    createdAt?: string;
    lastLoginAt?: string | null;
    accessToken?: string;
  }
} 