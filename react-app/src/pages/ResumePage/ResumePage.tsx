import { useState } from 'react'

import { Card } from '@/components/common'
import { PageHeading, PageLayout } from '@/components/layout'
import { useSiteData } from '@/features/site-data'

export function ResumePage() {
  const { data, loading, error } = useSiteData()
  const [activeTab, setActiveTab] = useState(0)

  if (loading || error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101010] text-[#dadada]">
        {loading && <p>Loading…</p>}
        {error && <p className="text-red-400">{error.message}</p>}
      </div>
    )
  }

  const resume = data.content.resume

  return (
    <PageLayout variant="back">
      <PageHeading prompt="Check out my" title="Resume" />

      {/* Education: flex col of cards */}
      <section className="my-12">
        <p className="text-sm text-[#9f9f9f]">Where have i studied?</p>
        <h2 className="text-2xl font-bold text-[#dadada] mb-6">Education</h2>
        <div className="flex flex-col gap-4">
          {resume.education.map((edu) => (
            <Card key={edu.institute}>
              <h3 className="text-lg font-semibold text-[#dadada]">{edu.institute}</h3>
              <p className="text-[#00c781] mt-1">{edu.degree}</p>
              <ul className="mt-2 space-y-1 text-sm text-[#9f9f9f] list-none p-0">
                {edu.details.cgpa != null && (
                  <li>CGPA: {edu.details.cgpa}</li>
                )}
                {edu.details.percentage != null && (
                  <li>Percentage: {edu.details.percentage}</li>
                )}
                <li>Graduated: {edu.details.graduated}</li>
                <li>{edu.details.location}</li>
              </ul>
            </Card>
          ))}
        </div>
      </section>

      {/* Experience: tabs with sliding indicator */}
      <section className="my-12">
        <p className="text-sm text-[#9f9f9f]">Where have i worked?</p>
        <h2 className="text-2xl font-bold text-[#dadada] mb-6">Experience</h2>
        <div className="relative">
          <div className="flex flex-col sm:flex-row gap-0 border-b border-[#3b3b3b27] relative">
            {resume.experience.map((exp, i) => (
              <button
                key={exp.company}
                type="button"
                onClick={() => setActiveTab(i)}
                className={`relative z-10 px-4 py-3 sm:py-2 text-left font-medium transition-colors min-w-0 ${activeTab === i ? 'text-[#00c781]' : 'text-[#9f9f9f] hover:text-[#dadada]'
                  }`}
              >
                {exp.company}
              </button>
            ))}
            <div
              className="absolute bottom-0 h-0.5 bg-[#00c781] transition-all duration-300 ease-out hidden sm:block"
              style={{
                width: `${100 / resume.experience.length}%`,
                left: `${(100 / resume.experience.length) * activeTab}%`,
              }}
            />
          </div>
          <div className="py-6">
            {resume.experience[activeTab] && (
              <>
                <h3 className="text-lg text-[#dadada]">
                  {resume.experience[activeTab].role}{' '}
                  <span className="text-[#00c781]">@{resume.experience[activeTab].company}</span>
                </h3>
                <p className="text-sm text-[#9f9f9f] mt-1">{resume.experience[activeTab].startDate}</p>
                <ul className="mt-4 space-y-2 text-[#9f9f9f] list-disc pl-5">
                  {resume.experience[activeTab].bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Skills: grid 3 cols */}
      <section className="my-12">
        <p className="text-sm text-[#9f9f9f]">Knowledge &</p>
        <h2 className="text-2xl font-bold text-[#dadada] mb-6">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resume.skills.map((group) => (
            <Card key={group.title} title={group.title}>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm text-[#9f9f9f]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
