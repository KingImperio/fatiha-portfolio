import { useId } from 'react'
import { cn } from '@/lib/utils'

interface AvailabilityStampProps {
  className?: string
}

const RING_RADIUS = 66
const TOP_PATH = `M 100,100 m -${RING_RADIUS},0 a ${RING_RADIUS},${RING_RADIUS} 0 1,1 ${RING_RADIUS * 2},0 a ${RING_RADIUS},${RING_RADIUS} 0 1,1 -${RING_RADIUS * 2},0`
const BOTTOM_PATH = `M 100,100 m -${RING_RADIUS},0 a ${RING_RADIUS},${RING_RADIUS} 0 0,0 ${RING_RADIUS * 2},0 a ${RING_RADIUS},${RING_RADIUS} 0 0,0 -${RING_RADIUS * 2},0`

/**
 * Circular availability stamp for the contact enquiry sheet.
 * Built from portfolio facts only — not an institutional seal.
 */
export function AvailabilityStamp({ className }: AvailabilityStampProps) {
  const rawId = useId()
  const uid = `avail-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <div aria-hidden="true" className={cn('w-[128px] select-none sm:w-[148px]', className)}>
      <svg
        viewBox="0 0 200 200"
        className="block h-auto w-full overflow-visible"
        style={{ transform: 'rotate(-7deg)' }}
      >
        <defs>
          <path id={`${uid}-top`} d={TOP_PATH} />
          <path id={`${uid}-bottom`} d={BOTTOM_PATH} />
        </defs>

        <circle cx="100" cy="100" r="91" fill="none" stroke="var(--zest)" strokeWidth="2.6" />
        <circle cx="100" cy="100" r="86" fill="none" stroke="var(--foreground)" strokeWidth="1" opacity="0.32" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="var(--foreground)" strokeWidth="0.9" opacity="0.55" />
        <circle cx="100" cy="100" r="48" fill="none" stroke="var(--foreground)" strokeWidth="1" opacity="0.4" />

        <g stroke="var(--zest)" strokeWidth="2.2" strokeLinecap="square">
          <line x1="100" y1="1" x2="100" y2="11" />
          <line x1="100" y1="189" x2="100" y2="199" />
          <line x1="1" y1="100" x2="11" y2="100" />
          <line x1="189" y1="100" x2="199" y2="100" />
        </g>

        <g
          fill="var(--foreground)"
          fontFamily="var(--font-mono)"
          fontSize="9.3"
          fontWeight="500"
          letterSpacing="0.9"
        >
          <text>
            <textPath href={`#${uid}-top`} startOffset="50%" textAnchor="middle">
              OPEN TO ENTRY-LEVEL ROLES
            </textPath>
          </text>
          <text>
            <textPath href={`#${uid}-bottom`} startOffset="50%" textAnchor="middle">
              OIL &amp; GAS · EPC · LAGOS
            </textPath>
          </text>
        </g>

        <text
          x="100"
          y="77"
          textAnchor="middle"
          fill="var(--zest)"
          fontFamily="var(--font-mono)"
          fontSize="8.4"
          fontWeight="500"
          letterSpacing="1.5"
        >
          PORTFOLIO · 2026
        </text>
        <line x1="72" y1="85" x2="128" y2="85" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
        <text
          x="100"
          y="123"
          textAnchor="middle"
          fill="var(--foreground)"
          fontFamily="var(--font-display)"
          fontSize="38"
          fontWeight="800"
          letterSpacing="-2"
        >
          FA
        </text>
        <line x1="72" y1="132" x2="128" y2="132" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
        <text
          x="100"
          y="146"
          textAnchor="middle"
          fill="var(--foreground)"
          opacity="0.7"
          fontFamily="var(--font-mono)"
          fontSize="8.2"
          fontWeight="500"
          letterSpacing="1"
        >
          REV B · LAGOS NG
        </text>
      </svg>
    </div>
  )
}
