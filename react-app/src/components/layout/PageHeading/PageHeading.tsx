import { Separator } from '@/components/common'

interface PageHeadingProps {
  prompt: string
  title: string
  className?: string
}

export function PageHeading({ prompt, title, className = '' }: PageHeadingProps) {
  return (
    <div className={className}>
      <p className="text-sm text-[#9f9f9f] uppercase tracking-wider">{prompt}</p>
      <h1 className="text-3xl md:text-4xl font-bold text-[#dadada] mt-1">{title}</h1>
      <Separator animated />
    </div>
  )
}
