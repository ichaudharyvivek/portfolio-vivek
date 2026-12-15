import { useEffect, useRef, useState } from 'react'

const TRANSITION_MS = 350

interface PageTransitionProps {
  isActive: boolean
  /** from-top = X button (down, cover, down off). from-bottom = nav (up, cover, down off). */
  variant?: 'top' | 'bottom'
}

/** Sliding window: enter → cover → exit (off bottom), then .is-reset snaps back without animating. */
export function PageTransition({ isActive, variant = 'top' }: PageTransitionProps) {
  const prevActive = useRef(isActive)
  const [isExiting, setExiting] = useState(false)
  const [isReset, setReset] = useState(false)

  useEffect(() => {
    if (prevActive.current && !isActive) {
      prevActive.current = isActive
      const id = requestAnimationFrame(() => setExiting(true))
      return () => cancelAnimationFrame(id)
    }
    prevActive.current = isActive
  }, [isActive])

  useEffect(() => {
    if (!isExiting) return
    const t = setTimeout(() => {
      setExiting(false)
      setReset(true)
    }, TRANSITION_MS)
    return () => clearTimeout(t)
  }, [isExiting])

  useEffect(() => {
    if (!isReset) return
    const id = requestAnimationFrame(() => setReset(false))
    return () => cancelAnimationFrame(id)
  }, [isReset])

  const variantClass = variant === 'bottom' ? 'page-transition--from-bottom' : 'page-transition--from-top'
  const className = `page-transition ${variantClass}${isActive ? ' is-active' : ''}${isExiting ? ' is-exiting' : ''}${isReset ? ' is-reset' : ''}`

  return <div className={className} aria-hidden />
}
