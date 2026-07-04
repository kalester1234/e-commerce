import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  initializeTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      resolvedTheme: 'light',
      setTheme: (theme) => {
        let resolved: 'light' | 'dark' = 'light';
        if (theme === 'system') {
          resolved = typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        } else {
          resolved = theme;
        }
        set({ theme, resolvedTheme: resolved });
        if (typeof window !== 'undefined') {
          const root = document.documentElement;
          if (resolved === 'dark') {
            root.classList.add('dark');
            root.style.colorScheme = 'dark';
          } else {
            root.classList.remove('dark');
            root.style.colorScheme = 'light';
          }
        }
      },
      toggleTheme: () => {
        const { resolvedTheme } = get();
        const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
        set({ theme: nextTheme, resolvedTheme: nextTheme });
        if (typeof window !== 'undefined') {
          const root = document.documentElement;
          if (nextTheme === 'dark') {
            root.classList.add('dark');
            root.style.colorScheme = 'dark';
          } else {
            root.classList.remove('dark');
            root.style.colorScheme = 'light';
          }
        }
      },
      initializeTheme: () => {
        const { theme } = get();
        get().setTheme(theme);
      }
    }),
    {
      name: 'theme-storage',
      skipHydration: true
    }
  )
);
