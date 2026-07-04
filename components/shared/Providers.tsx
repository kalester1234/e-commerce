'use client';

import React, { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useThemeStore } from '../../store/use-theme';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const initializeTheme = useThemeStore((state) => state.initializeTheme);
  const resolvedTheme = useThemeStore((state) => state.resolvedTheme);

  useEffect(() => {
    // Initialize theme from Zustand local storage
    initializeTheme();
  }, [initializeTheme]);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-900 dark:text-zinc-50 font-sans',
          duration: 3000,
          style: {
            borderRadius: '12px',
            fontSize: '14px',
            boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
          },
        }}
      />
      {children}
    </QueryClientProvider>
  );
}
