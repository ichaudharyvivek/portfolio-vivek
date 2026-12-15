import { Link } from 'react-router-dom'

import type { NavLink } from '@/types'

interface MobileNavProps {
  links: NavLink[]
  isOpen: boolean
  onClose: () => void
}

/**
 * Slide-out mobile menu with nav links. Toggle isOpen from parent (e.g. Header).
 */
export function MobileNav({ links, isOpen, onClose }: MobileNavProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden
      />
      <ul
        className={`fixed top-0 right-0 h-full w-64 max-w-[80vw] z-50 bg-[#161616] shadow-lg flex flex-col gap-4 pt-20 px-6 transition-transform duration-300 ease-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="navigation"
        aria-label="Mobile menu"
      >
        {links.map(({ label, path }) => (
          <li key={path}>
            <Link
              to={path}
              className="text-[#dadada] hover:text-white transition-colors block py-2"
              onClick={onClose}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
