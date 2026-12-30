import { useId } from 'react'
import { cn } from '@/lib/utils'

interface NdtMethodsProps {
  className?: string
}

const panelClass = 'bg-background p-5 sm:p-6 lg:p-7'

/**
 * Two schematic plates for the NDT methods Fatiha assisted with at
 * Dorman Long. These are method illustrations, not project data.
 */
export function NdtMethods({ className }: NdtMethodsProps) {
  const rawId = useId()
  const uid = `ndt-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const arrowId = `${uid}-arrow`

  return (
    <div className={cn('grid gap-px overflow-hidden bg-foreground/15 md:grid-cols-2', className)}>
        {/* ---------------- MPI ---------------- */}
        <div className={panelClass}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="label text-signal">NDT-01</p>
              <h4 className="mt-2 font-display text-[clamp(1.25rem,1.7vw,1.55rem)] font-semibold leading-tight tracking-[-0.02em]">
                Magnetic Particle Inspection
              </h4>
            </div>
            <span className="label shrink-0 border border-border px-2 py-1 text-muted-foreground">
              MPI
            </span>
          </div>
          <p className="mt-3 max-w-[44ch] text-[14.5px] leading-relaxed text-muted-foreground">
            Assisted Lead Inspectors with magnetic particle inspection on structural steel
            components.
          </p>

          <svg
            viewBox="0 0 460 176"
            role="img"
            aria-labelledby={`${uid}-mpi-title ${uid}-mpi-desc`}
            className="mt-6 block h-auto w-full text-foreground"
          >
            <title id={`${uid}-mpi-title`}>Magnetic particle inspection schematic</title>
            <desc id={`${uid}-mpi-desc`}>
              A magnetic yoke sits on a steel plate. Dashed orange field lines pass through the
              plate between the poles, and particles cluster at a surface indication.
            </desc>

            {/* corner registration marks */}
            <g stroke="currentColor" strokeWidth="1" opacity="0.35">
              <path d="M8 20 V8 H20" fill="none" />
              <path d="M440 8 H452 V20" fill="none" />
              <path d="M452 156 V168 H440" fill="none" />
              <path d="M20 168 H8 V156" fill="none" />
            </g>

            {/* Steel plate */}
            <rect
              x="32"
              y="100"
              width="396"
              height="30"
              fill="currentColor"
              fillOpacity="0.06"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line x1="32" y1="130" x2="428" y2="130" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />

            {/* Field lines through the plate */}
            <g
              fill="none"
              stroke="var(--zest)"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              className="ndt-flow"
            >
              <path d="M120 102 C168 132 292 132 340 102" opacity="0.95" />
              <path d="M142 104 C186 123 276 123 318 104" opacity="0.8" />
              <path d="M122 96 C156 64 304 64 338 96" opacity="0.55" />
            </g>

            {/* Yoke */}
            <path
              d="M118 100 V52 Q118 36 134 36 H326 Q342 36 342 52 V100"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <g fill="currentColor">
              <rect x="106" y="95" width="24" height="9" rx="1" />
              <rect x="330" y="95" width="24" height="9" rx="1" />
            </g>
            <g fill="var(--zest)">
              <rect x="103" y="56" width="30" height="5" rx="1" />
              <rect x="103" y="66" width="30" height="5" rx="1" />
              <rect x="103" y="76" width="30" height="5" rx="1" />
              <rect x="327" y="56" width="30" height="5" rx="1" />
              <rect x="327" y="66" width="30" height="5" rx="1" />
              <rect x="327" y="76" width="30" height="5" rx="1" />
            </g>

            {/* Surface indication + particle bleed-out */}
            <path
              d="M244 100 l-6 8 l9 2 l-4 9 l8 1"
              fill="none"
              stroke="var(--zest)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <g fill="var(--zest)">
              <circle cx="238" cy="96" r="1.8" />
              <circle cx="244" cy="93" r="2.2" />
              <circle cx="250" cy="95" r="1.6" />
              <circle cx="255" cy="91" r="2.4" />
              <circle cx="261" cy="95" r="1.7" />
              <circle cx="267" cy="93" r="1.5" />
              <circle cx="272" cy="97" r="1.2" />
            </g>

            {/* Leader + label */}
            <polyline
              points="258,89 302,64 360,64"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.75"
            />
            <text
              x="366"
              y="68"
              fill="var(--zest)"
              fontFamily="var(--font-mono)"
              fontSize="9.6"
              fontWeight="500"
              letterSpacing="1"
            >
              INDICATION
            </text>

          </svg>

          <p className="label mt-5 border-t border-border pt-3 text-muted-foreground">
            Yoke → magnetic field → particle indication
          </p>
        </div>

        {/* ---------------- UT ---------------- */}
        <div className={panelClass}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="label text-signal">NDT-02</p>
              <h4 className="mt-2 font-display text-[clamp(1.25rem,1.7vw,1.55rem)] font-semibold leading-tight tracking-[-0.02em]">
                Ultrasonic Testing
              </h4>
            </div>
            <span className="label shrink-0 border border-border px-2 py-1 text-muted-foreground">
              UT
            </span>
          </div>
          <p className="mt-3 max-w-[44ch] text-[14.5px] leading-relaxed text-muted-foreground">
            Assisted Lead Inspectors with ultrasonic testing on structural steel components.
          </p>

          <svg
            viewBox="0 0 460 176"
            role="img"
            aria-labelledby={`${uid}-ut-title ${uid}-ut-desc`}
            className="mt-6 block h-auto w-full text-foreground"
          >
            <title id={`${uid}-ut-title`}>Ultrasonic testing schematic</title>
            <desc id={`${uid}-ut-desc`}>
              An angle-beam probe on a steel plate sends an ultrasonic beam to the backwall, which
              reflects back toward the top surface. An inset shows an illustrative A-scan trace.
            </desc>

            <defs>
              <marker
                id={arrowId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--zest)" />
              </marker>
            </defs>

            {/* corner registration marks */}
            <g stroke="currentColor" strokeWidth="1" opacity="0.35">
              <path d="M8 20 V8 H20" fill="none" />
              <path d="M440 8 H452 V20" fill="none" />
              <path d="M452 156 V168 H440" fill="none" />
              <path d="M20 168 H8 V156" fill="none" />
            </g>

            {/* Steel plate */}
            <rect
              x="32"
              y="104"
              width="396"
              height="40"
              fill="currentColor"
              fillOpacity="0.06"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line x1="32" y1="144" x2="428" y2="144" stroke="currentColor" strokeWidth="2.2" opacity="0.75" />

            {/* Beam path */}
            <line
              x1="197"
              y1="96"
              x2="281"
              y2="143"
              stroke="var(--zest)"
              strokeWidth="2"
              strokeDasharray="7 4"
              markerEnd={`url(#${arrowId})`}
              className="ndt-flow"
            />
            <line
              x1="284"
              y1="141"
              x2="371"
              y2="105"
              stroke="var(--zest)"
              strokeWidth="2"
              strokeDasharray="7 4"
              markerEnd={`url(#${arrowId})`}
              className="ndt-flow"
            />

            {/* Normal at reflection point */}
            <line
              x1="282"
              y1="116"
              x2="282"
              y2="160"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="3 3"
              opacity="0.45"
            />

            {/* Probe wedge */}
            <path
              d="M116 104 V76 L162 54 L212 104 Z"
              fill="currentColor"
              fillOpacity="0.07"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line
              x1="154"
              y1="66"
              x2="188"
              y2="48"
              stroke="var(--zest)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <line x1="116" y1="104" x2="212" y2="104" stroke="currentColor" strokeWidth="1.4" />

            {/* Weld / examination zone tick marks on top surface */}
            <g stroke="currentColor" strokeWidth="1" opacity="0.5">
              <line x1="224" y1="100" x2="224" y2="108" />
              <line x1="270" y1="100" x2="270" y2="108" />
            </g>

            {/* A-scan inset */}
            <g>
              <rect
                x="322"
                y="22"
                width="112"
                height="62"
                fill="var(--background)"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.9"
              />
              <text
                x="330"
                y="36"
                fill="currentColor"
                opacity="0.55"
                fontFamily="var(--font-mono)"
                fontSize="7.6"
                fontWeight="500"
                letterSpacing="1.1"
              >
                A-SCAN
              </text>
              <line x1="330" y1="68" x2="428" y2="68" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
              <line x1="330" y1="26" x2="330" y2="80" stroke="var(--zest)" strokeWidth="0.9" opacity="0.4" className="ndt-scan" />
              <line x1="373" y1="46" x2="392" y2="46" stroke="var(--zest)" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.7" />
              <path
                d="M330 68 H340 L343 48 L346 68 H362 L366 65 L372 42 L378 65 H387 L392 56 L397 68 H428"
                fill="none"
                stroke="var(--zest)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </g>

          </svg>

          <p className="label mt-5 border-t border-border pt-3 text-muted-foreground">
            Probe → angled beam → backwall echo → A-scan
          </p>
        </div>
    </div>
  )
}
