import { X } from 'lucide-react'

import { TransitionLink } from '@/features/navigation'

export function BackButton() {
  return (
    <TransitionLink to="/" aria-label="Back to home">
      <div className="fixed right-6 top-6 z-10 text-(--color-foreground-default) hover:text-(--color-accent-default) transition-colors">
        <X size={32} strokeWidth={3} aria-hidden />
      </div>
    </TransitionLink>
  )
}
