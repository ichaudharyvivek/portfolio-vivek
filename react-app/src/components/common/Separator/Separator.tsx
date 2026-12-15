interface SeparatorProps {
  /** When true, render the animated green bar (for page headings) */
  animated?: boolean
  className?: string
}

export function Separator({ animated = false, className = '' }: SeparatorProps) {
  if (animated) {
    return <div className={`animated-bar ${className}`.trim()} aria-hidden />
  }

  return <hr className={`border-[#3b3b3b27] ${className}`.trim()} />
}
