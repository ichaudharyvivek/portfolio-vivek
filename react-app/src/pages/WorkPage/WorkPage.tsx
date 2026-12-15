import { ExternalLink } from 'lucide-react'

import { Card } from '@/components/common'
import { PageHeading, PageLayout } from '@/components/layout'
import { useSiteData } from '@/features/site-data'

export function WorkPage() {
  const { data, loading, error } = useSiteData()

  if (loading || error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101010] text-[#dadada]">
        {loading && <p>Loading…</p>}
        {error && <p className="text-red-400">{error.message}</p>}
      </div>
    )
  }

  const { work } = data

  return (
    <PageLayout variant="back">
      <PageHeading prompt="Showcasing some of my best" title="Works" />

      {/* Featured projects: grid */}
      <section className="my-12">
        <p className="text-sm text-[#9f9f9f]">Some things i've built</p>
        <h2 className="text-2xl font-bold text-[#dadada] mb-6">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {work.featured.map((project) => (
            <Card key={project.title}>
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-lg font-semibold text-[#dadada]">{project.title}</h3>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00c781] hover:text-white"
                    aria-label="GitHub"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
              <p className="text-[#9f9f9f] text-sm mt-2">{project.description}</p>
              <ul className="flex flex-wrap gap-2 mt-4 list-none p-0">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="text-xs text-[#00c781] px-2 py-0.5 rounded border border-[#00c781]/50"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* Other projects */}
      {work.other && work.other.length > 0 && (
        <section className="my-12">
          <p className="text-sm text-[#9f9f9f]">Other noteworthy projects</p>
          <h2 className="text-2xl font-bold text-[#dadada] mb-6 flex items-center gap-2">
            View the archive
            {work.archiveLink && (
              <a
                href={work.archiveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00c781] hover:text-white"
                aria-label="GitHub archive"
              >
                <ExternalLink size={24} />
              </a>
            )}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {work.other.map((project) => (
              <Card key={project.title}>
                <h3 className="text-lg font-semibold text-[#dadada]">{project.title}</h3>
                <p className="text-[#9f9f9f] text-sm mt-2">{project.description}</p>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#00c781] text-sm mt-2 hover:text-white"
                  >
                    GitHub <ExternalLink size={14} />
                  </a>
                )}
                {project.tech.length > 0 && (
                  <ul className="flex flex-wrap gap-2 mt-2 list-none p-0">
                    {project.tech.map((t) => (
                      <li key={t} className="text-xs text-[#9f9f9f]">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}
    </PageLayout>
  )
}
