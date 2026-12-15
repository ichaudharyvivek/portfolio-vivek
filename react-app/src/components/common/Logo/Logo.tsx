import { useTheme } from '@design-system'

import { TransitionLink } from '@/features/navigation'

interface LogoProps {
  className?: string
  size?: number
}

export function Logo({ className = '', size = 48 }: LogoProps) {
  const { tokens } = useTheme()
  const strokeColor = tokens.color.accent.default

  return (
    <TransitionLink to="/" className={`block ${className}`.trim()} aria-label="Home">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 472 472"
        className="fill-none"
        style={{ stroke: strokeColor }}
        aria-hidden
      >
        <title>Vivek Chaudhary</title>
        <g transform="translate(-253 -1424)">
          <path
            d="M264.224,0a10,10,0,0,1,8.662,5l84.231,146a10,10,0,0,1,0,9.994L272.886,307a10,10,0,0,1-8.662,5H95.776a10,10,0,0,1-8.662-5L2.883,161a10,10,0,0,1,0-9.994L87.114,5a10,10,0,0,1,8.662-5Z"
            transform="translate(266.115 1614.9) rotate(-30)"
            fill="none"
            stroke={strokeColor}
            strokeLinecap="round"
            strokeWidth="23"
          />
          <g transform="translate(453.5 1599.5)">
            <line
              x2="48"
              y2="137"
              fill="none"
              stroke={strokeColor}
              strokeLinecap="round"
              strokeWidth="23"
            />
            <line
              x1="48"
              y2="137"
              transform="translate(49)"
              fill="none"
              stroke={strokeColor}
              strokeLinecap="round"
              strokeWidth="23"
            />
          </g>
        </g>
      </svg>
    </TransitionLink>
  )
}
