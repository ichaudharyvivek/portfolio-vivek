import { useEffect, useState } from 'react'

import type { DataConfig } from '@/types'

import { SiteDataContext, type SiteDataContextValue } from './SiteDataContext'

const DATA_CONFIG_URL = '/config/data.config.json'

interface SiteDataProviderProps {
    children: React.ReactNode
}

export function SiteDataProvider({ children }: SiteDataProviderProps) {
    const [state, setState] = useState<SiteDataContextValue>({
        data: null,
        loading: true,
        error: null,
    })

    useEffect(() => {
        const loadData = async () => {
            try {
                const res = await fetch(DATA_CONFIG_URL)
                if (!res.ok) {
                    throw new Error(`Failed to load data config: ${res.status}`)
                }

                const data = (await res.json()) as DataConfig
                setState({ data, loading: false, error: null })
            } catch (err) {
                setState({
                    data: null,
                    loading: false,
                    error: err instanceof Error ? err : new Error(String(err)),
                })
            }
        }

        loadData()
    }, [])



    return (
        <SiteDataContext.Provider value={state}>
            {children}
        </SiteDataContext.Provider>
    )
}
