import { cn } from '@/lib/utils'

interface SteelConnectionDetailProps {
  className?: string
}

const DISC = { cx: 450, cy: 108, r: 66 }
const RING_INNER = 76
const RING_OUTER = 86
const TICKS = 32

const ticks = Array.from({ length: TICKS }, (_, i) => {
  const angle = (i * 2 * Math.PI) / TICKS
  const major = i % 8 === 0
  const medium = i % 4 === 0
  const r1 = major ? RING_INNER - 4 : medium ? RING_INNER - 1 : RING_INNER + 2
  return {
    key: i,
    major,
    x1: DISC.cx + Math.cos(angle) * r1,
    y1: DISC.cy + Math.sin(angle) * r1,
    x2: DISC.cx + Math.cos(angle) * RING_OUTER,
    y2: DISC.cy + Math.sin(angle) * RING_OUTER,
  }
})

/**
 * Hero drawing plate: a built-up I-section with weld callouts and a
 * bright orange survey disc. Hand-drawn SVG so it stays crisp, light
 * and consistent with the inspection-dossier art direction.
 */
export function SteelConnectionDetail({ className }: SteelConnectionDetailProps) {
  return (
    <figure className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 -z-0 opacity-70"
      />
      <svg
        viewBox="0 0 560 400"
        role="img"
        aria-labelledby="steel-detail-title steel-detail-desc"
        className="relative block h-auto w-full overflow-visible text-foreground"
      >
        <title id="steel-detail-title">
          Detail A — built-up steel I-section with weld inspection callout
        </title>
        <desc id="steel-detail-desc">
          Technical drawing of an I-section cross-section. Orange fillet welds sit at the
          web-to-flange junctions. A callout reads fillet weld, visual testing and magnetic
          particle inspection to AWS D1.1 and WPS. An orange survey disc with degree ticks
          sits behind the dimension lines.
        </desc>

        <defs>
          <marker
            id="scd-arrow"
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

        {/* Plate header */}
        <text
          x="4"
          y="16"
          className="fill-current font-mono"
          fontSize="10.5"
          fontWeight="500"
          letterSpacing="1.2"
          opacity="0.72"
        >
          DETAIL A — BUILT-UP I-SECTION
        </text>
        <text
          x="4"
          y="32"
          className="fill-current font-mono"
          fontSize="9"
          letterSpacing="1"
          opacity="0.45"
        >
          SECTION / WELD CHECK · NTS
        </text>

        {/* Orange survey disc + tick ring */}
        <g>
          <circle cx={DISC.cx} cy={DISC.cy} r={RING_INNER} fill="none" stroke="currentColor" strokeWidth="1" opacity="0.25" />
          {ticks.map((tick) => (
            <line
              key={tick.key}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke="currentColor"
              strokeWidth={tick.major ? 1.6 : 0.9}
              opacity={tick.major ? 0.7 : 0.4}
            />
          ))}
          <text
            x={DISC.cx}
            y="16"
            textAnchor="middle"
            className="fill-current font-mono"
            fontSize="9"
            fontWeight="500"
            letterSpacing="1"
            opacity="0.65"
          >
            N
          </text>
          <circle cx={DISC.cx} cy={DISC.cy} r={DISC.r} fill="var(--zest)" />
          <circle cx={DISC.cx} cy={DISC.cy} r={DISC.r - 10} fill="none" stroke="var(--paper)" strokeWidth="1" opacity="0.38" />
          <line x1={DISC.cx - 50} y1={DISC.cy} x2={DISC.cx + 50} y2={DISC.cy} stroke="var(--paper)" strokeWidth="1" opacity="0.3" />
          <line x1={DISC.cx} y1={DISC.cy - 50} x2={DISC.cx} y2={DISC.cy + 50} stroke="var(--paper)" strokeWidth="1" opacity="0.3" />
        </g>

        {/* Centre lines */}
        <line x1="186" y1="62" x2="186" y2="374" stroke="currentColor" strokeWidth="0.9" strokeDasharray="14 4 2 4" opacity="0.35" />
        <line x1="54" y1="216" x2="322" y2="216" stroke="currentColor" strokeWidth="0.9" strokeDasharray="14 4 2 4" opacity="0.35" />

        {/* Built-up I-section */}
        <path
          d="M86 94 H286 V118 H193 V314 H286 V338 H86 V314 H179 V118 H86 Z"
          fill="currentColor"
        />

        {/* Fillet welds at web / flange junctions */}
        <g fill="var(--zest)">
          <path d="M179 118 L179 133 L164 118 Z" />
          <path d="M193 118 L193 133 L208 118 Z" />
          <path d="M179 314 L179 299 L164 314 Z" />
          <path d="M193 314 L193 299 L208 314 Z" />
        </g>

        {/* Section variable labels inside the shape */}
        <text
          x="252"
          y="111"
          textAnchor="middle"
          fill="var(--paper)"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontSize="15"
        >
          t<tspan dy="3.5" fontSize="10">f</tspan>
        </text>
        <text
          x="186"
          y="212"
          textAnchor="middle"
          fill="var(--paper)"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontSize="14"
          transform="rotate(-90 186 216)"
        >
          t<tspan dy="3" fontSize="10">w</tspan>
        </text>

        {/* Dimension b — width */}
        <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8">
          <line x1="86" y1="94" x2="86" y2="64" />
          <line x1="286" y1="94" x2="286" y2="64" />
          <line x1="86" y1="72" x2="286" y2="72" markerStart="url(#scd-arrow)" markerEnd="url(#scd-arrow)" />
        </g>
        <text
          x="186"
          y="66"
          textAnchor="middle"
          fill="currentColor"
          stroke="var(--background)"
          strokeWidth="5"
          paintOrder="stroke"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontSize="15"
        >
          b
        </text>

        {/* Dimension d — depth */}
        <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8">
          <line x1="286" y1="94" x2="342" y2="94" />
          <line x1="286" y1="338" x2="342" y2="338" />
          <line x1="334" y1="94" x2="334" y2="338" markerStart="url(#scd-arrow)" markerEnd="url(#scd-arrow)" />
        </g>
        <text
          x="343"
          y="221"
          fill="currentColor"
          stroke="var(--background)"
          strokeWidth="5"
          paintOrder="stroke"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontStyle="italic"
          fontSize="15"
        >
          d
        </text>

        {/* Weld callout */}
        <g>
          <circle cx="213" cy="310" r="3" fill="var(--zest)" />
          <polyline
            points="213,310 334,366 548,366"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.85"
          />
          <text
            x="338"
            y="358"
            className="fill-current font-mono"
            fontSize="10.5"
            fontWeight="500"
            letterSpacing="1"
          >
            FILLET WELD — VT / MPI
          </text>
          <text
            x="338"
            y="386"
            className="fill-current font-mono"
            fontSize="9.5"
            letterSpacing="1"
            opacity="0.62"
          >
            AWS D1.1 · WPS · ASME
          </text>
        </g>
      </svg>
      <figcaption className="label mt-3 flex items-center justify-between gap-4 text-muted-foreground">
        <span>Fig. 01 — Section &amp; weld inspection</span>
        <span className="hidden sm:inline">NTS</span>
      </figcaption>
    </figure>
  )
}
