import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { TransitionContext } from './TransitionContext'

const TRANSITION_MS = 500

interface TransitionProviderProps {
  children: React.ReactNode
}

export function TransitionProvider({ children }: TransitionProviderProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [isActive, setActive] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setActive(false), TRANSITION_MS)
    return () => clearTimeout(t)
  }, [])

  const navigateWithTransition = useCallback(
    (to: string) => {
      if (to === location.pathname) {
        return
      }

      setActive(true)
      setTimeout(() => {
        navigate(to)
        setActive(false)
      }, TRANSITION_MS)
    },
    [navigate, location.pathname],
  )

  return (
    <TransitionContext.Provider value={{ isActive, navigateWithTransition }}>
      {children}
    </TransitionContext.Provider>
  )
}
