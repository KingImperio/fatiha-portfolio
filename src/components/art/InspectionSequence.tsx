import type { ComponentType } from 'react'
import { inspectionSequence, type InspectionIcon } from '@/data/portfolio'

const iconProps = {
  viewBox: '0 0 64 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-11 w-auto shrink-0',
  'aria-hidden': true,
} as const

function DrawingIcon() {
  return (
    <svg {...iconProps}>
      <rect x="14" y="5" width="30" height="36" />
      <path
        d="M23 14 H37 V17 H32 V29 H37 V32 H23 V29 H28 V17 H23 Z"
        strokeWidth="1.3"
      />
      <path d="M50 12 V34 M47 12 H53 M47 34 H53" stroke="var(--zest)" strokeWidth="1.8" />
    </svg>
  )
}

function MeasureIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8 29 H56 M8 35 H56" />
      <path d="M11 29 V11 H23 V14 H14 V29" />
      <path d="M43 29 V11 H31 V14 H40 V29" />
      <path d="M23 11 H31" stroke="var(--zest)" strokeWidth="2.2" />
      <path d="M18 35 V38 M25 35 V40 M32 35 V38 M39 35 V40 M46 35 V38" strokeWidth="1.2" />
    </svg>
  )
}

function WeldIcon() {
  return (
    <svg {...iconProps}>
      <rect x="6" y="29" width="52" height="10" />
      <path d="M26 6 H38 V29 H26 Z" />
      <path d="M26 29 L26 19 L16 29 Z" fill="var(--zest)" stroke="none" />
      <path d="M38 29 L38 19 L48 29 Z" fill="var(--zest)" stroke="none" />
    </svg>
  )
}

function NdtIcon() {
  return (
    <svg {...iconProps}>
      <rect x="5" y="31" width="54" height="9" />
      <path d="M35 31 L44 8 L57 14 L48 31 Z" />
      <path d="M39 31 L23 38.5" stroke="var(--zest)" strokeWidth="2" />
      <path d="M23 38.5 L48 31" stroke="var(--zest)" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  )
}

function RecordsIcon() {
  return (
    <svg {...iconProps}>
      <rect x="18" y="8" width="28" height="35" />
      <rect x="25" y="4" width="14" height="7" fill="var(--background)" />
      <path d="M24 18 H40 M24 24 H40 M24 30 H34" strokeWidth="1.3" opacity="0.65" />
      <path d="M26 36 L30 40 L38 31" stroke="var(--zest)" strokeWidth="2.1" />
    </svg>
  )
}

const icons: Record<InspectionIcon, ComponentType> = {
  drawing: DrawingIcon,
  measure: MeasureIcon,
  weld: WeldIcon,
  ndt: NdtIcon,
  records: RecordsIcon,
}

export function InspectionSequence() {
  return (
    <div className="mt-12 border-y border-border py-8 md:mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="label text-muted-foreground">Inspection sequence</p>
        <p className="label text-muted-foreground">Drawing → Load-out</p>
      </div>

      <ol className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
        {inspectionSequence.map((step) => {
          const Icon = icons[step.icon]
          return (
            <li
              key={step.code}
              className="lg:border-l lg:border-border lg:pl-5 lg:first:border-l-0 lg:first:pl-0"
            >
              <div className="flex items-start justify-between gap-3">
                <Icon />
                <span className="label pt-1 text-signal">{step.code}</span>
              </div>
              <h4 className="mt-4 font-display text-[15px] font-semibold leading-snug tracking-[-0.01em]">
                {step.title}
              </h4>
              <p className="mt-1.5 max-w-[28ch] text-[13px] leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
