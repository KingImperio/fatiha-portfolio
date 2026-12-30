import { ArrowDownRight } from 'lucide-react'
import { RevealLines, Reveal } from '@/components/reactbits'
import { SteelConnectionDetail } from '@/components/art/SteelConnectionDetail'

const titleBlock = [
  { label: 'Discipline', value: 'Civil Engineering', cls: '' },
  { label: 'Specialism', value: 'Structural steel QC & weld inspection', cls: 'border-l pl-4' },
  {
    label: 'Standards',
    value: 'AWS D1.1 · ASME · WPS',
    cls: 'border-t sm:border-t-0 sm:border-l sm:pl-4',
  },
  { label: 'Based', value: 'Ikorodu, Lagos', cls: 'border-t border-l pl-4 lg:border-t-0' },
  {
    label: 'Availability',
    value: 'Open to entry-level roles',
    cls: 'border-t sm:border-l sm:pl-4 lg:border-t-0',
    accent: true,
  },
  {
    label: 'Sheet',
    value: '01 / 06',
    cls: 'border-t border-l pl-4 sm:border-l-0 sm:pl-0 lg:border-t-0 lg:border-l lg:pl-4',
  },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-name" className="relative flex min-h-[calc(100svh-4rem)] flex-col">
      <div className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col px-5 sm:px-8 lg:px-12">
        {/* Sheet meta line */}
        <div className="grid grid-cols-2 items-center gap-x-4 gap-y-1 border-b border-border py-3 sm:grid-cols-3">
          <span className="label inline-flex items-center gap-2.5 text-foreground">
            <span aria-hidden="true" className="h-[3px] w-5 shrink-0 bg-zest" />
            Sheet 01 / 06
          </span>
          <span className="label hidden text-center text-muted-foreground sm:block">
            Field Inspection Dossier — 2026
          </span>
          <span className="label text-right tabular-nums text-muted-foreground">
            6.60° N, 3.51° E
          </span>
        </div>

        {/* Name + positioning + field drawing */}
        <div className="flex flex-1 flex-col justify-center py-8 md:py-10">
          <h1
            id="hero-name"
            className="font-display font-extrabold uppercase leading-[0.84] tracking-[-0.05em] text-[clamp(2.3rem,12.4vw,11.5rem)] [font-stretch:93%]"
          >
            <RevealLines lines={['Fatiha', 'Abdurrazzaq']} delay={0.05} />
            <span className="sr-only"> — Civil Engineering Graduate, QC &amp; Weld Inspection</span>
          </h1>

          <div className="mt-8 grid gap-x-8 gap-y-10 md:mt-10 md:grid-cols-12 md:items-end lg:gap-x-10">
            <div className="md:col-span-7">
              <p className="font-display text-[clamp(1.35rem,2.4vw,2.2rem)] font-semibold uppercase leading-[1.08] tracking-[-0.025em]">
                Civil engineering graduate <span className="text-muted-foreground">/</span> QC &amp;
                weld inspection
              </p>
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted-foreground">
                  Site supervision, structural steel QC and weld inspection — working to AWS D1.1,
                  ASME and WPS.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href="#experience"
                    className="label inline-flex items-center gap-2 text-foreground underline-offset-4 hover:underline"
                  >
                    View experience
                    <ArrowDownRight className="size-3.5 text-signal" aria-hidden="true" />
                  </a>
                  <span className="label inline-flex items-center gap-2 text-signal">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-zest" />
                    Open to entry-level roles
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal className="w-full md:col-span-5 md:ml-auto" delay={0.35}>
              <SteelConnectionDetail />
            </Reveal>
          </div>
        </div>

        {/* Engineering-drawing title block */}
        <Reveal delay={0.45}>
          <dl className="grid grid-cols-2 border-t border-border sm:grid-cols-3 lg:grid-cols-6">
            {titleBlock.map((cell) => (
              <div key={cell.label} className={`border-border py-4 pr-4 ${cell.cls}`}>
                <dt className="label text-muted-foreground">{cell.label}</dt>
                {cell.accent ? (
                  <dd className="mt-1.5 flex items-start gap-2 text-[14px] font-medium leading-snug text-signal">
                    <span aria-hidden="true" className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-zest" />
                    <span>{cell.value}</span>
                  </dd>
                ) : (
                  <dd className="mt-1.5 text-[14px] font-medium leading-snug">{cell.value}</dd>
                )}
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
