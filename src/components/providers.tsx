'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SessionProvider } from 'next-auth/react';
import { useState } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { AvatarUrlProvider } from '@/contexts/AvatarUrlContext';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AvatarUrlProvider>
            {children}
          </AvatarUrlProvider>
        </AuthProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
} 