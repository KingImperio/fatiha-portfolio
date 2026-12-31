import { useId } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PlateProps {
  className?: string
}

function registrationMarks(width: number, height: number) {
  return (
    <g stroke="currentColor" strokeWidth="1" opacity="0.32" fill="none">
      <path d={`M10 22 V10 H22`} />
      <path d={`M${width - 22} 10 H${width - 10} V22`} />
      <path d={`M${width - 10} ${height - 22} V${height - 10} H${width - 22}`} />
      <path d={`M22 ${height - 10} H10 V${height - 22}`} />
    </g>
  )
}

const mono = 'var(--font-mono)'
const display = 'var(--font-display)'

const legendCell =
  'bg-paper px-3 py-3 sm:px-4'

/* ------------------------------------------------------------------ */
/* S-01 — Drawing check: beam splice elevation with fit-up gap        */
/* ------------------------------------------------------------------ */

export function DrawingCheckPlate({ className }: PlateProps) {
  const rawId = useId()
  const uid = `dc-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const arrowId = `${uid}-arrow`

  return (
    <div className={cn('paper-plate paper-grain bg-paper p-5 text-ink sm:p-7', className)}>
      <svg
        viewBox="0 0 560 236"
        role="img"
        aria-labelledby={`${uid}-title ${uid}-desc`}
        className="block h-auto w-full"
      >
        <title id={`${uid}-title`}>Beam splice elevation drawing check</title>
        <desc id={`${uid}-desc`}>
          Schematic beam splice in elevation. Two beam ends meet at end plates across a narrow
          orange centreline. Dimension L spans the beam length above; the fit-up gap between the
          plates is called out below. Illustrative only.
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

        {registrationMarks(560, 236)}

        {/* Overall length dimension */}
        <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.75">
          <line x1="56" y1="78" x2="56" y2="34" />
          <line x1="484" y1="78" x2="484" y2="34" />
          <line x1="56" y1="44" x2="484" y2="44" markerStart={`url(#${arrowId})`} markerEnd={`url(#${arrowId})`} />
        </g>
        <text
          x="270"
          y="34"
          textAnchor="middle"
          fill="currentColor"
          fontFamily={mono}
          fontSize="15"
          fontWeight="500"
          letterSpacing="0.6"
        >
          L — PER DRAWING
        </text>

        {/* Beam webs */}
        <rect x="56" y="90" width="192" height="70" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.2" />
        <rect x="284" y="90" width="200" height="70" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.2" />
        {/* Beam flanges */}
        <rect x="56" y="78" width="192" height="12" fill="currentColor" />
        <rect x="56" y="160" width="192" height="12" fill="currentColor" />
        <rect x="284" y="78" width="200" height="12" fill="currentColor" />
        <rect x="284" y="160" width="200" height="12" fill="currentColor" />

        {/* End plates */}
        <rect x="248" y="58" width="12" height="134" fill="currentColor" />
        <rect x="272" y="58" width="12" height="134" fill="currentColor" />

        {/* Bolts */}
        <g fill="var(--paper)" stroke="currentColor" strokeWidth="1.4">
          {[76, 104, 132, 160].map((y) => (
            <g key={y}>
              <circle cx="254" cy={y} r="4" />
              <circle cx="278" cy={y} r="4" />
            </g>
          ))}
        </g>

        {/* Orange centreline / witness line through the gap */}
        <line
          x1="265"
          y1="24"
          x2="265"
          y2="224"
          stroke="var(--zest)"
          strokeWidth="1.6"
          strokeDasharray="12 5 2 5"
        />

        {/* Fit-up gap callout */}
        <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8">
          <line x1="260" y1="194" x2="260" y2="218" />
          <line x1="270" y1="194" x2="270" y2="218" />
          <line x1="234" y1="210" x2="258" y2="210" markerEnd={`url(#${arrowId})`} />
          <line x1="296" y1="210" x2="272" y2="210" markerEnd={`url(#${arrowId})`} />
        </g>
        <text
          x="302"
          y="215"
          fill="var(--signal)"
          fontFamily={mono}
          fontSize="15"
          fontWeight="500"
          letterSpacing="0.8"
        >
          GAP · FIT-UP
        </text>
      </svg>

      <dl className="mt-5 grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-3">
        <div className={legendCell}>
          <dt className="label text-signal">L</dt>
          <dd className="mt-1.5 text-[13.5px] leading-snug text-ink/75">
            Overall length and member size checked against the drawing.
          </dd>
        </div>
        <div className={legendCell}>
          <dt className="label text-signal">GAP</dt>
          <dd className="mt-1.5 text-[13.5px] leading-snug text-ink/75">
            Fit-up gap and joint preparation verified before welding.
          </dd>
        </div>
        <div className={legendCell}>
          <dt className="label text-signal">Witness line</dt>
          <dd className="mt-1.5 text-[13.5px] leading-snug text-ink/75">
            Centreline mark-up that locates the joint on the member.
          </dd>
        </div>
      </dl>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* S-02 — Visual & dimensional: fillet weld profile                    */
/* ------------------------------------------------------------------ */

export function WeldProfilePlate({ className }: PlateProps) {
  const rawId = useId()
  const uid = `wp-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const hatchId = `${uid}-hatch`
  const arrowId = `${uid}-arrow`

  return (
    <div className={cn('paper-plate paper-grain bg-paper p-5 text-ink sm:p-7', className)}>
      <svg
        viewBox="0 0 560 244"
        role="img"
        aria-labelledby={`${uid}-title ${uid}-desc`}
        className="block h-auto w-full"
      >
        <title id={`${uid}-title`}>Fillet weld cross-section with leg and throat</title>
        <desc id={`${uid}-desc`}>
          Schematic T-joint cross-section. A vertical plate meets a base plate with an orange
          fillet weld in the corner. The weld leg is dimensioned along the base plate and the
          throat is shown as a dashed line from the root to the weld face. Illustrative only.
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
          <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1.3" opacity="0.32" />
          </pattern>
        </defs>

        {registrationMarks(560, 244)}

        {/* Plates */}
        <rect x="64" y="150" width="432" height="44" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.6" />
        <rect x="258" y="34" width="44" height="116" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.6" />

        {/* Fillet weld (convex face) */}
        <path
          d="M302 106 Q324 122 346 150 L302 150 Z"
          fill="var(--zest)"
          stroke="currentColor"
          strokeWidth="1.1"
        />

        {/* Throat line: root to weld face */}
        <line x1="302" y1="150" x2="324" y2="128" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
        <polyline
          points="318,134 364,106 430,106"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.7"
        />
        <text x="368" y="98" fill="currentColor" fontFamily={mono} fontSize="15" fontWeight="500" letterSpacing="0.7">
          THROAT
        </text>

        {/* Leg dimension along the base plate */}
        <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8">
          <line x1="302" y1="194" x2="302" y2="224" />
          <line x1="346" y1="152" x2="346" y2="224" />
          <line x1="302" y1="214" x2="342" y2="214" markerStart={`url(#${arrowId})`} markerEnd={`url(#${arrowId})`} />
        </g>
        <text x="324" y="238" textAnchor="middle" fill="currentColor" fontFamily={mono} fontSize="15" fontWeight="500" letterSpacing="0.7">
          LEG
        </text>

        <text x="34" y="34" fill="currentColor" opacity="0.55" fontFamily={mono} fontSize="12.5" letterSpacing="1">
          FILLET WELD · SCHEMATIC
        </text>
      </svg>

      <dl className="mt-5 grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-3">
        <div className={legendCell}>
          <dt className="label text-signal">LEG</dt>
          <dd className="mt-1.5 text-[13.5px] leading-snug text-ink/75">
            Fillet weld gauge checks leg length against the drawing.
          </dd>
        </div>
        <div className={legendCell}>
          <dt className="label text-signal">THROAT</dt>
          <dd className="mt-1.5 text-[13.5px] leading-snug text-ink/75">
            Shortest distance from the weld root to the weld face.
          </dd>
        </div>
        <div className={legendCell}>
          <dt className="label text-signal">FACE</dt>
          <dd className="mt-1.5 text-[13.5px] leading-snug text-ink/75">
            Visual inspection checks profile, finish and surface defects.
          </dd>
        </div>
      </dl>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* S-03 — WPS compliance: groove joint + variable checklist            */
/* ------------------------------------------------------------------ */

const wpsVariables = ['Process', 'Position', 'Current (A)', 'Voltage (V)', 'Travel speed']

export function WpsCheckPlate({ className }: PlateProps) {
  const rawId = useId()
  const uid = `wps-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const hatchId = `${uid}-hatch`

  return (
    <div className={cn('paper-plate paper-grain bg-paper p-5 text-ink sm:p-7', className)}>
      <div className="grid items-center gap-7 md:grid-cols-[1.05fr_1fr] md:gap-8">
        <svg
          viewBox="0 0 560 250"
          role="img"
          aria-labelledby={`${uid}-title ${uid}-desc`}
          className="block h-auto w-full"
        >
          <title id={`${uid}-title`}>Single-V groove joint schematic</title>
          <desc id={`${uid}-desc`}>
            Schematic cross-section of a single-V groove butt joint. Two hatched plates meet in a
            V groove with an orange root pass and layered fill passes. Illustrative only.
          </desc>
          <defs>
            <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1.3" opacity="0.32" />
            </pattern>
          </defs>

          {registrationMarks(560, 250)}

          {/* Groove weld zone */}
          <path d="M230 96 L330 96 L294 160 L266 160 Z" fill="var(--zest)" fillOpacity="0.14" />

          {/* Plates */}
          <path d="M50 96 L230 96 L266 160 L50 160 Z" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.6" />
          <path d="M510 96 L330 96 L294 160 L510 160 Z" fill={`url(#${hatchId})`} stroke="currentColor" strokeWidth="1.6" />

          {/* Passes */}
          <g fill="none" stroke="var(--zest)" strokeLinecap="round">
            <path d="M240 130 Q280 116 320 130" strokeWidth="6" />
            <path d="M226 114 Q280 98 334 114" strokeWidth="6" />
            <path d="M232 98 Q280 88 328 98" strokeWidth="7" />
          </g>
          <circle cx="280" cy="150" r="8" fill="var(--zest)" />

          {/* Leaders */}
          <polyline points="272,146 186,216 40,216" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          <text x="40" y="208" fill="var(--signal)" fontFamily={mono} fontSize="15" fontWeight="500" letterSpacing="0.7">
            ROOT PASS
          </text>
          <polyline points="312,122 386,56 520,56" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
          <text x="520" y="48" textAnchor="end" fill="currentColor" fontFamily={mono} fontSize="15" fontWeight="500" letterSpacing="0.7">
            FILL PASSES
          </text>
        </svg>

        <div>
          <p className="label text-signal">WPS variables — verify at station</p>
          <ul className="mt-4 border-t border-ink/20">
            {wpsVariables.map((name) => (
              <li
                key={name}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-ink/15 py-3"
              >
                <span className="text-[14.5px] font-medium leading-none">{name}</span>
                <span aria-hidden="true" className="h-px border-b border-dotted border-ink/35" />
                <span
                  aria-hidden="true"
                  className="size-4 border border-ink/45"
                />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] leading-relaxed text-ink/65">
            Weld parameter values are taken from the job WPS and are left blank in this
            illustration.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* S-05 — Load-out records: tagged member + dispatch checklist        */
/* ------------------------------------------------------------------ */

const loadOutChecks = [
  'Mark matches the load-out document',
  'Dimensional and visual checks recorded',
  'Components listed for delivery',
  'Sequenced so components are not mixed up',
]

export function LoadOutPlate({ className }: PlateProps) {
  return (
    <div className={cn('paper-plate paper-grain bg-paper p-5 text-ink sm:p-7', className)}>
      <div className="grid items-center gap-7 md:grid-cols-[0.9fr_1fr] md:gap-8">
        <svg
          viewBox="0 0 320 250"
          role="img"
          aria-labelledby="loadout-plate-title loadout-plate-desc"
          className="mx-auto block h-auto w-full max-w-[320px]"
        >
          <title id="loadout-plate-title">Tagged structural member schematic</title>
          <desc id="loadout-plate-desc">
            Schematic beam with a tag wired to its bottom flange. The tag carries a large TAG
            label and barcode marks. Illustrative only.
          </desc>

          {registrationMarks(320, 250)}

          <text x="22" y="34" fill="currentColor" opacity="0.55" fontFamily={mono} fontSize="12.5" letterSpacing="1">
            MEMBER + TAG
          </text>

          {/* Beam */}
          <rect x="22" y="112" width="276" height="12" fill="currentColor" />
          <rect x="22" y="124" width="276" height="42" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.2" />
          <rect x="22" y="166" width="276" height="12" fill="currentColor" />

          {/* Wire + tag */}
          <line x1="160" y1="178" x2="160" y2="196" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="160" cy="204" r="4.5" fill="var(--paper)" stroke="currentColor" strokeWidth="1.6" />
          <rect x="104" y="196" width="112" height="44" fill="var(--paper)" stroke="currentColor" strokeWidth="0" />
          <rect x="102" y="204" width="116" height="42" fill="var(--paper)" stroke="currentColor" strokeWidth="1.6" />
          <text
            x="160"
            y="232"
            textAnchor="middle"
            fill="currentColor"
            fontFamily={display}
            fontSize="24"
            fontWeight="800"
            letterSpacing="2"
          >
            TAG
          </text>
        </svg>

        <div>
          <p className="label text-signal">Load-out checklist</p>
          <ul className="mt-4 border-t border-ink/20">
            {loadOutChecks.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-ink/15 py-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-4 shrink-0 place-items-center bg-zest text-ink"
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="text-[14.5px] leading-snug">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] leading-relaxed text-ink/65">
            Illustrative checklist — load-out documents follow the project&rsquo;s own procedure.
          </p>
        </div>
      </div>
    </div>
  )
}
