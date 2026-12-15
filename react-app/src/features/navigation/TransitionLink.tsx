import { Link } from 'react-router-dom'

import { usePageTransition } from './usePageTransition'

interface TransitionLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
  children: React.ReactNode
  onClick?: () => void
}

export function TransitionLink({ to, children, onClick, ...rest }: TransitionLinkProps) {
  const ctx = usePageTransition()

  const handleClick = (e: React.MouseEvent) => {
    if (ctx) {
      e.preventDefault()
      ctx.navigateWithTransition(to)
    }

    onClick?.()
  }

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  )
}
