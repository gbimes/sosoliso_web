'use client';

import { createContext, useContext, useState } from 'react';

interface AvatarUrlContextType {
  latestAvatarUrl: string | null;
  setLatestAvatarUrl: (url: string | null) => void;
  /** Avatar URL fetched from DB (e.g. on dashboard load) – source of truth when no recent upload */
  fetchedAvatarUrl: string | null;
  setFetchedAvatarUrl: (url: string | null) => void;
}

const AvatarUrlContext = createContext<AvatarUrlContextType | undefined>(undefined);

export function AvatarUrlProvider({ children }: { children: React.ReactNode }) {
  const [latestAvatarUrl, setLatestAvatarUrl] = useState<string | null>(null);
  const [fetchedAvatarUrl, setFetchedAvatarUrl] = useState<string | null>(null);
  return (
    <AvatarUrlContext.Provider
      value={{
        latestAvatarUrl,
        setLatestAvatarUrl,
        fetchedAvatarUrl,
        setFetchedAvatarUrl,
      }}
    >
      {children}
    </AvatarUrlContext.Provider>
  );
}

export function useAvatarUrl() {
  const context = useContext(AvatarUrlContext);
  if (context === undefined) {
    throw new Error('useAvatarUrl must be used within an AvatarUrlProvider');
  }
  return context;
}
