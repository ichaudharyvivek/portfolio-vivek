import { useEffect, useState } from 'react'

interface TypewriterProps {
  words: string[]
  waitMs?: number
  className?: string
}

/** Cycles through words; shows current word with cursor. */
export function Typewriter({ words, waitMs = 2000, className = '' }: TypewriterProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length === 0) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), waitMs)
    return () => clearInterval(id)
  }, [words.length, waitMs])

  const word = words[index]

  return (
    <span className={className}>
      {word ?? ''}
      <span className="animate-pulse">|</span>
    </span>
  )
}
