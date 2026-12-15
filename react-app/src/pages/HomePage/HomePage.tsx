import { Github, Instagram, Linkedin } from 'lucide-react'

import { Button, Typewriter } from '@/components/common'
import { Header, PageLayout } from '@/components/layout'
import { Particles } from '@/features/particles'
import { useSiteData } from '@/features/site-data'
import type { NavLink, SocialLink } from '@/types'

const DEFAULT_NAV: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Resume', path: '/resume' },
  { label: 'Work', path: '/work' },
  { label: 'Contact', path: '/contact' },
]

const socialIconMap:
  Record<
    string,
    React.ComponentType<{ size?: number; className?: string; strokeWidth?: number; strokeLinecap?: 'square' | 'round'; strokeLinejoin?: 'miter' | 'round' | 'bevel' }>
  > = {
  Github,
  Instagram,
  LinkedIn: Linkedin,
}

function LeftRail({ socials }: { socials: SocialLink[] }) {
  return (
    <aside
      className="fixed left-8 bottom-0 hidden md:flex flex-col items-center gap-(--space-8)"
      aria-label="Social links"
    >
      <div className="flex flex-col gap-(--space-12) shrink-0">
        {socials.map(({ name, href }) => {
          const Icon = socialIconMap[name]
          return (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-(--color-foreground-default) hover:text-(--color-accent-default) transition-colors"
              aria-label={name}
            >
              {Icon ? (
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              ) : (
                name
              )}
            </a>
          )
        })}
      </div>
      <div className="h-20 w-px bg-(--color-foreground-default) opacity-75" aria-hidden />
    </aside>
  )
}

function RightRail({ email }: { email: string }) {
  return (
    <aside
      className="fixed right-8 bottom-0 hidden md:flex flex-col items-center gap-(--space-8) font-mono"
      aria-label="Email"
    >
      <div
        className="shrink-0 text-sm text-(--color-foreground-default)"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <a
          href={`mailto:${email}`}
          className="hover:text-(--color-accent-default) transition-colors"
        >
          {email}
        </a>
      </div>
      <div className="h-20 w-px bg-(--color-foreground-default) opacity-75" aria-hidden />
    </aside>
  )
}

export function HomePage() {
  const { data } = useSiteData()
  if (!data) {
    return <></>;
  }

  const { meta, content: { home } } = data
  return (
    <PageLayout variant="header" header={<Header links={DEFAULT_NAV} />}>
      {/* Background particles */}
      <Particles id="particles-bg" />

      {/* Left and right rails */}
      <LeftRail socials={meta.socials} />
      <RightRail email={meta.email} />

      {/* Main content - centered with left/top 50% + translate */}
      <div className="fixed z-0 flex flex-col left-1/2 top-2/5 text-center gap-(--space-4) -translate-x-1/2 -translate-y-1/2">

        {/* Name */}
        <h1 className="text-4xl font-bold text-(--color-foreground-default)">
          {home.title}
        </h1>

        {/* One line bio */}
        <h3 className="text-xl text-(--color-foreground-muted)">
          I'm a <Typewriter words={home.keywords} />
        </h3>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-(--space-8) mt-8">
          <Button href={home.ctaPrimary.href} variant="primary">
            {home.ctaPrimary.label}
          </Button>

          <Button href={home.ctaSecondary.href} variant="secondary" external>
            {home.ctaSecondary.label}
          </Button>
        </div>
      </div>

      <footer className="fixed bottom-6 left-0 right-0 text-center text-sm text-(--color-foreground-default) font-mono">
        Designed & Developed by&nbsp;
        <a
          href={`mailto:${meta.email}`}
          className="text-(--color-foreground-accent) transition-shadow hover:drop-shadow-[0_0_4px_var(--color-foreground-accent)]"
        >
          {meta.author}
        </a>
      </footer>
    </PageLayout>
  )
}
