import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { Splash } from '@/components/common'
import { PageTransition, TransitionProvider, usePageTransition } from '@/features/navigation'

function LayoutContent() {
  const ctx = usePageTransition()
  const location = useLocation()
  const [splashDone, setSplashDone] = useState(false)
  const showSplash = location.pathname === '/' && !splashDone

  return (
    <>
      {/* Show page transition when navigating between pages */}
      <PageTransition isActive={ctx?.isActive ?? false} />

      {/* Show splash screen on home page */}
      {showSplash && <Splash onComplete={() => setSplashDone(true)} />}

      {/* Render the current page */}
      <Outlet />
    </>
  )
}

export function Layout() {
  return (
    <TransitionProvider>
      <LayoutContent />
    </TransitionProvider>
  )
}
