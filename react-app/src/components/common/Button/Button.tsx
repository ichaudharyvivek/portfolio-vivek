import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary'

interface ButtonProps {
  children: React.ReactNode
  href: string
  variant?: ButtonVariant
  external?: boolean
  className?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center justify-center px-4 py-2 rounded border-2 font-semibold transition-colors border-[var(--color-accent-default)] bg-[var(--color-accent-default)] text-[var(--color-background-default)] hover:bg-transparent hover:text-[var(--color-accent-default)]',
  secondary:
    'inline-flex items-center justify-center px-4 py-2 rounded border-2 font-semibold transition-colors border-[var(--color-accent-default)] text-[var(--color-accent-default)] hover:bg-[var(--color-accent-default)] hover:text-[var(--color-background-default)]',
}

export function Button({
  children,
  href,
  variant = 'primary',
  external = false,
  className = '',
}: ButtonProps) {
  const classes = `${variantClasses[variant]} ${className}`.trim()

  if (href.startsWith('mailto:')) {
    return <a href={href} className={classes}>{children}</a>
  }
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return <Link to={href} className={classes}>{children}</Link>
}
