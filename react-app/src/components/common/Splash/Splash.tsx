import { useEffect, useState } from 'react'

const SPLASH_DURATION_MS = 2500
const FADE_DURATION_MS = 500
const STROKE_COLOR = '#00c781'

interface SplashProps {
  onComplete?: () => void
}

export function Splash({ onComplete }: SplashProps) {
  const [visible, setVisible] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const showTimer = setTimeout(() => setFadeOut(true), SPLASH_DURATION_MS)
    const doneTimer = setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, SPLASH_DURATION_MS + FADE_DURATION_MS)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-1001 flex items-center justify-center bg-[#000000] transition-opacity duration-500 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      aria-hidden
    >
      <div
        className={`inline-block w-[120px] h-auto transition-opacity duration-500 drop-shadow-[0_0_2px_rgba(0,158,102,0.5)] ${fadeOut ? 'opacity-0' : 'opacity-100'
          }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="120"
          height="120"
          viewBox="0 0 472 472"
          className="fill-none"
          aria-hidden
        >
          <g transform="translate(-253 -1424)">
            <path
              className="splash-logo__hex"
              d="M264.224,0a10,10,0,0,1,8.662,5l84.231,146a10,10,0,0,1,0,9.994L272.886,307a10,10,0,0,1-8.662,5H95.776a10,10,0,0,1-8.662-5L2.883,161a10,10,0,0,1,0-9.994L87.114,5a10,10,0,0,1,8.662-5Z"
              transform="translate(266.115 1614.9) rotate(-30)"
              fill="none"
              stroke={STROKE_COLOR}
              strokeLinecap="round"
              strokeWidth="20"
            />
            <g className="splash-logo__nm" transform="translate(453.5 1599.5)">
              <line
                x2="48"
                y2="137"
                fill="none"
                stroke={STROKE_COLOR}
                strokeLinecap="round"
                strokeWidth="20"
              />
              <line
                x1="48"
                y2="137"
                transform="translate(49)"
                fill="none"
                stroke={STROKE_COLOR}
                strokeLinecap="round"
                strokeWidth="20"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}
