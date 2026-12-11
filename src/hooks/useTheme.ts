import { useContext } from 'react'
import { ThemeContext } from '../contexts/theme-context'

/** Acesso ao tema atual e às funções de troca (precisa estar dentro do ThemeProvider) */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme precisa ser usado dentro de <ThemeProvider>')
  return ctx
}

/** Cores do tema atual para componentes que recebem cor por prop (canvas/SVG não leem variáveis CSS) */
const palette = {
  dark: { fg: '#e9e9ef', accent: '#c7d2fe', bg: '#0d0e12' },
  light: { fg: '#16171d', accent: '#4f46e5', bg: '#f4f4f6' },
} as const

export function useThemeColors() {
  return palette[useTheme().theme]
}
