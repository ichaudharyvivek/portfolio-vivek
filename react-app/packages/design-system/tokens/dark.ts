import { primitives as p } from './primitives'

export const darkTokens = {
  color: {
    foreground: {
      default: p.colors.gray[100],
      muted: p.colors.gray[500],
      accent: p.colors.green[500],
      onAccent: p.colors.black[900],
    },
    background: {
      default: p.colors.black[900],
      subtle: p.colors.black[800],
      accent: p.colors.green[500],
      overlay: 'rgba(0, 0, 0, 0.7)',
    },
    border: {
      default: p.colors.gray[800],
      subtle: p.colors.black[700],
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
    sm: '0 1px 3px 0 rgb(0 0 0 / 0.25)',
    md: '0 4px 8px -1px rgb(0 0 0 / 0.35)',
    lg: '0 10px 20px -3px rgb(0 0 0 / 0.4)',
  },
  opacity: p.opacity,
  transition: p.transition,
} as const
