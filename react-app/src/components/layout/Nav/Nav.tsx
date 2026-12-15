import { TransitionLink } from '@/features/navigation'
import type { NavLink } from '@/types'

interface NavProps {
  links: NavLink[]
  onLinkClick?: (path: string) => void
  className?: string
  linkClassName?: string
}

export function  Nav({ links, onLinkClick, className = '', linkClassName = '' }: NavProps) {
  return (
    <ul className={`flex items-center gap-6 list-none m-0 p-0 ${className}`.trim()}>
      {links.map(({ label, path }) => (
        <li key={path}>
          <TransitionLink
            to={path}
            className={`text-(--color-foreground-default) hover:text-(--color-foreground-onAccent) transition-colors no-underline ${linkClassName}`.trim()}
            onClick={() => onLinkClick?.(path)}
          >
            {label}
          </TransitionLink>
        </li>
      ))}
    </ul>
  )
}
