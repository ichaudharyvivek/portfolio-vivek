import { Button, Card } from '@/components/common'
import { PageHeading, PageLayout } from '@/components/layout'
import { useSiteData } from '@/features/site-data'

export function AboutPage() {
  const { data, loading, error } = useSiteData()

  if (loading || error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101010] text-[#dadada]">
        {loading && <p>Loading…</p>}
        {error && <p className="text-red-400">{error.message}</p>}
      </div>
    )
  }

  const { meta, content } = data
  const about = content.about

  return (
    <PageLayout variant="back">
      <PageHeading prompt="Get to know me" title="About Me" />

      {/* Intro: flex row on desktop, column on mobile */}
      <section className="flex flex-col md:flex-row gap-8 my-12">
        <div className="flex-shrink-0 w-full md:w-80">
          <img
            src="/images/vivek_img.jpg"
            alt=""
            className="w-full rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl font-bold text-[#dadada]">{about.intro.title}</h1>
          <h2 className="text-xl text-[#00c781]">{about.intro.subtitle}</h2>
          <p className="text-[#9f9f9f]">{about.intro.bio}</p>
          <dl className="text-[#9f9f9f] space-y-1">
            <p><span className="text-[#00c781]">Name: </span>{meta.author}</p>
            <p><span className="text-[#00c781]">Email: </span>{meta.email}</p>
            {meta.location && (
              <p><span className="text-[#00c781]">Location: </span>{meta.location}</p>
            )}
          </dl>
          {about.intro.resume && (
            <Button href={about.intro.resume.href} variant="primary" external>
              {about.intro.resume.label}
            </Button>
          )}
        </div>
      </section>

      {/* Skills: name + value (e.g. progress or list) */}
      <section className="my-12">
        <p className="text-sm text-[#9f9f9f]">Technologies i have</p>
        <h2 className="text-2xl font-bold text-[#dadada] mb-4">Worked with</h2>
        <ul className="flex flex-wrap gap-3 list-none p-0 m-0">
          {about.skills.map((skill) => (
            <li
              key={skill.name}
              className="px-3 py-1 rounded bg-[#161616] text-[#dadada] text-sm capitalize"
            >
              {skill.name}
              {skill.value != null && (
                <span className="text-[#00c781] ml-1">({skill.value}%)</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Services: grid 3 cols */}
      <section className="my-12">
        <p className="text-sm text-[#9f9f9f]">Liked my work?</p>
        <h2 className="text-2xl font-bold text-[#dadada] mb-6">My Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {about.services.map((s) => (
            <Card key={s.title} title={s.title}>
              <p className="text-[#9f9f9f] text-sm">{s.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
