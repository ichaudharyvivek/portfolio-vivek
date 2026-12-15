import { useSiteData } from '@/hooks'

/**
 * Phase 3: App now has SiteDataProvider; verify config load.
 */
function App() {
  const { data, loading, error } = useSiteData()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Portfolio</h1>
        {loading && <p className="mt-2 text-gray-400 text-sm">Loading config…</p>}
        {error && <p className="mt-2 text-red-400 text-sm">Error: {error.message}</p>}
        {data && (
          <p className="mt-2 text-gray-400 text-sm">
            Phase 3 — {data.meta.title} · Nav: {data.nav.length} links
          </p>
        )}
      </div>
    </div>
  )
}

export default App
