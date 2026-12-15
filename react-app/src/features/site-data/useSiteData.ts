import { useContext } from 'react'

import { SiteDataContext } from '@/features/site-data'

export function useSiteData() {
  const context = useContext(SiteDataContext)
  if (context === null) {
    throw new Error('useSiteData must be used within SiteDataProvider')
  }
  return context
}
