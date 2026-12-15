import { primitives as p } from './primitives'

export const lightTokens = {
  color: {
    foreground: {
      default: p.colors.gray[900],
      muted: p.colors.gray[500],
      accent: p.colors.green[500],
      onAccent: p.colors.white[0],
    },
    background: {
      default: p.colors.white[0],
      subtle: p.colors.white[50],
      accent: p.colors.green[500],
      overlay: 'rgba(0, 0, 0, 0.5)',
    },
    border: {
      default: p.colors.gray[200],
      subtle: p.colors.gray[100],
    },
    accent: {
      default: p.colors.green[500],
      hover: p.colors.green[600],
      active: p.colors.green[700],
    },
  },
  space: p.spacing,
  typography: {
    fontFamily: p.fontFamily,
    fontSize: p.fontSize,
    fontWeight: p.fontWeight,
    lineHeight: p.lineHeight,
    letterSpacing: p.letterSpacing,
  },
  radius: p.radius,
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  },
  opacity: p.opacity,
  transition: p.transition,
} as const
