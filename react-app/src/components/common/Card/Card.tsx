interface CardProps {
  title?: string
  children: React.ReactNode
  className?: string
}

export function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`rounded-lg border border-[#3b3b3b27] bg-[#161616] p-6 ${className}`.trim()}>
      {title && (
        <h3 className="text-lg font-semibold text-[#dadada] mb-3">{title}</h3>
      )}
      {children}
    </div>
  )
}
