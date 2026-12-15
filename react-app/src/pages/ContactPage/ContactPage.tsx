import { Mail, MapPin, Phone, User } from 'lucide-react'

import { Button } from '@/components/common'
import { PageHeading, PageLayout } from '@/components/layout'
import { useSiteData } from '@/features/site-data'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Name: User,
  Location: MapPin,
  'Call Me': Phone,
  'Email Me': Mail,
}

export function ContactPage() {
  const { data, loading, error } = useSiteData()

  if (loading || error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#101010] text-[#dadada]">
        {loading && <p>Loading…</p>}
        {error && <p className="text-red-400">{error.message}</p>}
      </div>
    )
  }

  const { contact } = data

  return (
    <PageLayout variant="back">
      <PageHeading prompt="Feel free to contact me" title="Get in Touch" />

      {/* Two columns: flex row on desktop, stack on mobile */}
      <section className="flex flex-col md:flex-row gap-12 my-12">
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-[#dadada] mb-2">{contact.messageHeading}</h2>
          <p className="text-[#9f9f9f] mb-4">{contact.messageBody}</p>
          <Button href={`mailto:${data.footer.email}`} variant="primary">
            {contact.sayHelloLabel}
          </Button>
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-[#dadada] mb-4">{contact.contactHeading}</h2>
          <ul className="space-y-4 list-none p-0 m-0">
            {contact.items.map((item) => {
              const Icon = iconMap[item.label]
              return (
                <li key={item.label} className="flex gap-4 items-start">
                  {Icon && (
                    <span className="text-[#00c781] flex-shrink-0">
                      <Icon size={20} />
                    </span>
                  )}
                  <div>
                    <h3 className="text-sm font-medium text-[#dadada]">{item.label}</h3>
                    <p className="text-[#9f9f9f]">{item.value}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </PageLayout>
  )
}
