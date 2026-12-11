import { createContext } from 'react'

// O objeto de contexto fica separado do Provider (ThemeContext.tsx) para o Fast Refresh do Vite funcionar
export type Theme = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'tema'

type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
  setTheme: (t: Theme) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
