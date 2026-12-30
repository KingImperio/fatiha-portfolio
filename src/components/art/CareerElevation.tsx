import { cn } from '@/lib/utils'

interface CareerElevationProps {
  className?: string
}

/**
 * Drawn-to-scale record of roles from the CV, plotted Jun 2023 → Jul 2026.
 * Field / site roles are solid ink; the additional customer-experience
 * role is drawn as an outlined signal bar so it reads as a different track.
 * HTML bars keep the labels fully legible at every breakpoint.
 */
const DOMAIN_END = 37 // months from Jun 2023 to Jul 2026 inclusive

const roles = [
  {
    role: 'Site Engineer (SIWES)',
    company: 'Afstruct International Limited',
    period: "Jun '23 – Nov '23",
    start: 0,
    end: 5,
    kind: 'site' as const,
  },
  {
    role: 'Site Engineer',
    company: 'Volia Nigeria Limited',
    period: "Oct '24 – Jan '25",
    start: 16,
    end: 19,
    kind: 'site' as const,
  },
  {
    role: 'Customer Experience Personnel',
    company: 'Fintrage Nigeria Limited',
    period: "Jan '25 – Aug '25",
    start: 19,
    end: 26,
    kind: 'additional' as const,
  },
  {
    role: 'QC Inspector',
    company: 'Dorman Long Engineering Limited',
    period: "Nov '25 – Jul '26",
    start: 29,
    end: 37,
    kind: 'site' as const,
  },
]

const YEAR_TICKS = [
  { month: 0, label: "Jun '23", anchor: 'start' as const },
  { month: 12, label: "Jun '24", anchor: 'middle' as const },
  { month: 24, label: "Jun '25", anchor: 'middle' as const },
  { month: 37, label: "Jul '26", anchor: 'end' as const },
]

function pct(month: number) {
  return (month / DOMAIN_END) * 100
}

export function CareerElevation({ className }: CareerElevationProps) {
  return (
    <figure className={cn('relative', className)}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="label text-foreground">Fig. 02 — Experience record</span>
        <span className="label text-muted-foreground">Plotted from CV · Jun 2023 – Jul 2026</span>
      </figcaption>

      <div className="mt-6 grid gap-6 rounded-none border border-border bg-background/60 p-5 sm:p-7">
        {roles.map((item) => {
          const left = pct(item.start)
          const width = Math.max(pct(item.end) - left, 1.2)
          const isAdditional = item.kind === 'additional'
          return (
            <div key={item.role}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-tight tracking-[-0.01em]">
                    {item.role}
                  </p>
                  <p className="label mt-1.5 text-muted-foreground">{item.company}</p>
                </div>
                <span className="label shrink-0 tabular-nums text-muted-foreground">
                  {item.period}
                </span>
              </div>

              {/* Track */}
              <div className="relative mt-3 h-3.5 w-full" aria-hidden="true">
                {YEAR_TICKS.map((tick) => (
                  <span
                    key={tick.month}
                    className="absolute inset-y-0 w-px bg-foreground/10"
                    style={{ left: `${pct(tick.month)}%` }}
                  />
                ))}
                <span
                  className={cn(
                    'absolute inset-y-0',
                    isAdditional
                      ? 'border border-dashed border-zest bg-zest/15'
                      : 'bg-foreground',
                  )}
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              </div>
            </div>
          )
        })}

        {/* Shared month axis */}
        <div className="relative h-5 border-t border-foreground/35" aria-hidden="true">
          {YEAR_TICKS.map((tick) => (
            <span key={tick.month} className="absolute top-0" style={{ left: `${pct(tick.month)}%` }}>
              <span className="block h-2 w-px bg-foreground/50" />
              <span
                className={cn(
                  'label absolute top-2.5 whitespace-nowrap tabular-nums text-muted-foreground',
                  tick.anchor === 'start' && 'left-0',
                  tick.anchor === 'middle' && '-translate-x-1/2',
                  tick.anchor === 'end' && '-translate-x-full',
                )}
              >
                {tick.label}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="label mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-5 bg-foreground" />
          Field / site role
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-5 border border-dashed border-zest bg-zest/15" />
          Additional experience
        </span>
      </div>
    </figure>
  )
}
