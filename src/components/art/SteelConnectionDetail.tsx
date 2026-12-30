import { useId } from 'react'
import { cn } from '@/lib/utils'

interface SteelConnectionDetailProps {
  className?: string
}

const weldMap = [
  { code: 'W1', zone: 'Flange → end plate', method: 'UT · VT' },
  { code: 'W2', zone: 'Web → end plate', method: 'MPI · VT' },
  { code: 'W3', zone: 'Continuity stiffener', method: 'VT' },
]

const badgeClass =
  'label absolute z-10 inline-flex h-6 min-w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-zest px-1.5 text-[10px] font-semibold leading-none text-[#12140f]'

/**
 * Hero plate: an illustrative beam-to-end-plate moment connection with a
 * three-zone weld map (W1–W3). Hand-drawn SVG so it stays crisp and light.
 * Dimensions are parametric symbols only — no invented sizes or test values.
 */
export function SteelConnectionDetail({ className }: SteelConnectionDetailProps) {
  const rawId = useId()
  const uid = `conn-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const arrowId = `${uid}-arrow`

  return (
    <figure className={cn('relative border border-foreground/25 bg-background', className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <span className="label text-foreground">
          Detail A-01 <span className="hidden sm:inline">— Beam-to-column connection</span>
        </span>
        <span className="label shrink-0 text-muted-foreground">Rev B · NTS</span>
      </div>

      <div className="paper-grain relative aspect-[560/424] w-full overflow-hidden">
        <svg
          viewBox="0 0 560 424"
          role="img"
          aria-labelledby={`${uid}-title ${uid}-desc`}
          className="block h-full w-full text-foreground"
        >
          <title id={`${uid}-title`}>
            Illustrative beam-to-column steel connection with weld map
          </title>
          <desc id={`${uid}-desc`}>
            Elevation of a steel beam bolted through an end plate to a column. Orange tags W1,
            W2 and W3 mark the flange-to-end-plate weld, the web-to-end-plate weld and the
            column continuity stiffener. A small Section A–A inset shows the beam I-section. This
            is an illustrative schematic, not project data.
          </desc>

          <defs>
            <marker
              id={arrowId}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
            </marker>
          </defs>

          {/* Corner registration marks */}
          <g stroke="currentColor" strokeWidth="1" opacity="0.3">
            <path d="M14 28 V14 H28" fill="none" />
            <path d="M532 14 H546 V28" fill="none" />
            <path d="M546 396 V410 H532" fill="none" />
            <path d="M28 410 H14 V396" fill="none" />
          </g>

          {/* Column centreline */}
          <line
            x1="81"
            y1="8"
            x2="81"
            y2="416"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="14 4 2 4"
            opacity="0.35"
          />

          {/* Column */}
          <rect
            x="58"
            y="18"
            width="46"
            height="388"
            fill="currentColor"
            fillOpacity="0.05"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <line x1="67" y1="18" x2="67" y2="406" stroke="currentColor" strokeWidth="0.9" opacity="0.35" />
          <line x1="95" y1="18" x2="95" y2="406" stroke="currentColor" strokeWidth="0.9" opacity="0.35" />

          {/* Continuity stiffeners (hidden lines, highlighted as W3) */}
          <g fill="var(--zest)" fillOpacity="0.08" stroke="var(--zest)" strokeWidth="1.3" strokeDasharray="5 3">
            <rect x="58" y="124" width="46" height="22" />
            <rect x="58" y="278" width="46" height="22" />
          </g>

          {/* End plate */}
          <rect
            x="104"
            y="94"
            width="22"
            height="236"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
          />

          {/* Bolts through column flange + end plate */}
          <g stroke="currentColor" strokeWidth="1.4">
            {[110, 314].map((y) => (
              <g key={y}>
                <line x1="42" y1={y} x2="142" y2={y} strokeWidth="2.6" />
                <rect x="42" y={y - 6} width="14" height="12" fill="currentColor" stroke="none" />
                <rect x="128" y={y - 6} width="14" height="12" fill="currentColor" stroke="none" />
                <line x1="56" y1={y - 8} x2="56" y2={y + 8} />
                <line x1="128" y1={y - 8} x2="128" y2={y + 8} />
                <line x1="92" y1={y - 9} x2="92" y2={y + 9} strokeDasharray="2 2" opacity="0.5" />
              </g>
            ))}
          </g>

          {/* Beam web */}
          <rect
            x="126"
            y="146"
            width="394"
            height="132"
            fill="currentColor"
            fillOpacity="0.06"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Beam flanges */}
          <rect x="126" y="124" width="394" height="22" fill="currentColor" />
          <rect x="126" y="278" width="394" height="22" fill="currentColor" />

          {/* Beam centreline */}
          <line
            x1="30"
            y1="212"
            x2="550"
            y2="212"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="14 4 2 4"
            opacity="0.32"
          />

          {/* Weld accents at web / end plate junctions */}
          <g fill="var(--zest)">
            <path d="M126 146 L126 158 L138 146 Z" />
            <path d="M126 278 L126 266 L138 278 Z" />
            <path d="M126 170 L126 180 L136 170 Z" />
            <path d="M126 254 L126 244 L136 254 Z" />
          </g>

          {/* Weld map leader lines */}
          <g fill="none" stroke="var(--zest)" strokeWidth="1.2">
            <polyline points="148,108 134,139" />
            <polyline points="164,192 132,170" />
            <polyline points="44,112 58,131" />
          </g>

          {/* Dimension d — beam depth */}
          <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8">
            <line x1="520" y1="124" x2="546" y2="124" />
            <line x1="520" y1="300" x2="546" y2="300" />
            <line
              x1="538"
              y1="124"
              x2="538"
              y2="300"
              markerStart={`url(#${arrowId})`}
              markerEnd={`url(#${arrowId})`}
            />
          </g>
          <text
            x="546"
            y="217"
            fill="currentColor"
            fontFamily="var(--font-mono)"
            fontSize="15"
            fontWeight="500"
          >
            d
          </text>

          {/* Section A–A inset */}
          <g>
            <rect x="450" y="18" width="96" height="88" fill="var(--background)" fillOpacity="0.85" />
            <line
              x1="462"
              y1="64"
              x2="534"
              y2="64"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeDasharray="8 3 2 3"
              opacity="0.35"
            />
            <line
              x1="498"
              y1="24"
              x2="498"
              y2="104"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeDasharray="8 3 2 3"
              opacity="0.35"
            />
            <rect x="468" y="40" width="60" height="9" fill="currentColor" />
            <rect x="468" y="80" width="60" height="9" fill="currentColor" />
            <rect x="494" y="49" width="8" height="31" fill="currentColor" />
            <g fill="var(--zest)">
              <path d="M494 49 L494 57 L486 49 Z" />
              <path d="M502 49 L502 57 L510 49 Z" />
              <path d="M494 80 L494 72 L486 80 Z" />
              <path d="M502 80 L502 72 L510 80 Z" />
            </g>
          </g>
        </svg>

        {/* HTML annotation badges (crisp at every breakpoint) */}
        <span className={badgeClass} style={{ left: '27.5%', top: '24.5%' }}>
          W1
        </span>
        <span className={badgeClass} style={{ left: '30.5%', top: '45.3%' }}>
          W2
        </span>
        <span className={badgeClass} style={{ left: '7.8%', top: '26.4%' }}>
          W3
        </span>
        <span className="label absolute right-[3%] top-[3%] text-muted-foreground">
          Section A–A
        </span>
      </div>

      <div className="grid grid-cols-3 gap-px border-t border-border bg-border">
        {weldMap.map((item) => (
          <div key={item.code} className="bg-background px-3 py-3 sm:px-4">
            <span className="label inline-flex h-5 min-w-6 items-center justify-center bg-zest px-1.5 text-[9.5px] font-semibold leading-none text-[#12140f]">
              {item.code}
            </span>
            <p className="mt-2 text-[12.5px] font-medium leading-tight sm:text-[13.5px]">
              {item.zone}
            </p>
            <p className="label mt-1.5 text-muted-foreground">{item.method}</p>
          </div>
        ))}
      </div>

      <figcaption className="label flex items-center justify-between gap-3 border-t border-border px-4 py-2.5 text-muted-foreground">
        <span>Fig. 01 — Illustrative weld map</span>
        <span className="hidden text-right sm:inline">Not project data</span>
      </figcaption>
    </figure>
  )
}
