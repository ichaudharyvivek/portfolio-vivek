import { createContext } from 'react'

import type { ThemeTokens } from './tokens'

export type ThemeMode = 'light' | 'dark'

export interface ThemeContextValue {
  theme: ThemeMode
  setTheme: (mode: ThemeMode) => void
  tokens: ThemeTokens
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)
