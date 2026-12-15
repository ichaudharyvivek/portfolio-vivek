import { type ReactNode, useLayoutEffect, useState } from 'react'

import type { ThemeMode } from './ThemeContext'
import { ThemeContext } from './ThemeContext'
import { darkTokens, lightTokens, type ThemeTokens } from './tokens'

const STORAGE_KEY = 'app-theme'

const PREFIX_MAP: Record<string, string> = {
  foreground: 'color-foreground',
  background: 'color-background',
  border: 'color-border',
  accent: 'color-accent',
  fontFamily: 'font',
  fontSize: 'text',
  fontWeight: 'font-weight',
  lineHeight: 'leading',
  letterSpacing: 'tracking',
  space: 'space',
  radius: 'radius',
  shadow: 'shadow',
  opacity: 'opacity',
  transition: 'transition',
}

interface ThemeProviderProps {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeMode>(getStoredTheme)

  const tokens = theme === 'dark' ? darkTokens : lightTokens
  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, mode)
    }
  }

  useLayoutEffect(() => {
    injectCSSVariables(tokens)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme, tokens])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, tokens }}>
      {children}
    </ThemeContext.Provider>
  )
}

const getStoredTheme = (): ThemeMode => {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') {
    return stored
  }

  return 'dark'
}

function setVars(root: HTMLElement, prefix: string, obj: Record<string, unknown>) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'object' && value !== null) {
      const nested = PREFIX_MAP[key] ?? `${prefix}-${key}`
      setVars(root, nested, value as Record<string, unknown>)
    } else {
      root.style.setProperty(`--${prefix}-${key}`, String(value))
    }
  }
}

/**
 * Recursively walks the token tree and sets CSS custom properties on <html>.
 * Variable names are derived from PREFIX_MAP + the leaf key:
 *
 *   tokens.color.foreground.default        →  --color-foreground-default
 *   tokens.color.accent.hover              →  --color-accent-hover
 *   tokens.typography.fontSize.xl          →  --text-xl
 *   tokens.typography.fontWeight.bold      →  --font-weight-bold
 *   tokens.typography.lineHeight.tight     → --leading-tight
 *   tokens.typography.letterSpacing.tight  → --tracking-tight
 *   tokens.space[4]                        →  --space-4
 *   tokens.radius.md                       →  --radius-md
 *   tokens.shadow.lg                       →  --shadow-lg
 *   tokens.opacity[50]                     →  --opacity-50
 *   tokens.transition.fast                 →  --transition-fast
 *
 * Usage in CSS / Tailwind:
 *   color: var(--color-foreground-default);
 *   className="text-(--color-foreground-muted)"
 */
const injectCSSVariables = (tokens: ThemeTokens) => {
  setVars(document.documentElement, '', tokens as unknown as Record<string, unknown>)
}