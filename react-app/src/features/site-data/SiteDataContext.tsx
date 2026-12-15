import { createContext } from 'react'

import type { DataConfig } from '@/types'

export interface SiteDataContextValue {
  data: DataConfig | null
  loading: boolean
  error: Error | null
}

export const SiteDataContext = createContext<SiteDataContextValue | null>(null)
