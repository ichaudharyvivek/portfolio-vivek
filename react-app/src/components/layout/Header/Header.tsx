import { Menu } from 'lucide-react'
import { useState } from 'react'

import { Logo } from '@/components/common'
import { MobileNav } from '@/features/navigation'
import type { NavLink } from '@/types'

import { Nav } from '../Nav'

interface HeaderProps {
  links: NavLink[]
  onNavLinkClick?: (path: string) => void
  className?: string
}

export function Header({ links, onNavLinkClick, className = '' }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header
        className={`container mx-auto px-4 py-4 flex items-center justify-between max-w-5xl ${className}`.trim()}
      >
        <Logo size={40} />
        <Nav
          links={links}
          onLinkClick={onNavLinkClick}
          className="hidden md:flex"
        />
        <button
          type="button"
          className="md:hidden p-2 text-(--color-foreground-default) hover:text-(--color-foreground-onAccent)"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <Menu size={24} />
        </button>
      </header>
      <MobileNav
        links={links}
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  )
}
