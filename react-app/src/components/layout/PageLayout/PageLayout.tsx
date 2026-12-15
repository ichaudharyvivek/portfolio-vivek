import { BackButton } from '../BackButton'

interface PageLayoutProps {
  header?: React.ReactNode
  children: React.ReactNode
  variant?: 'back' | 'header' | 'none'
}

export function PageLayout({
  header,
  children,
  variant = 'none',
}: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-(--color-background-default)">
      {variant === 'header' && (
        <nav id="nav-header-container">
          {header}
        </nav>
      )}

      {variant === 'back' && (
        <nav id="nav-back-container">
          <BackButton />
        </nav>
      )}

      <main id="main-container">
        {children}
      </main>
    </div>
  )
}
