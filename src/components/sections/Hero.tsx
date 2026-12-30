import { ArrowDownRight } from 'lucide-react'
import { RevealLines, Reveal } from '@/components/reactbits'
import { SteelConnectionDetail } from '@/components/art/SteelConnectionDetail'
import { profile } from '@/data/portfolio'

const titleBlock = [
  { label: 'Discipline', value: 'Civil Engineering' },
  { label: 'Specialism', value: 'Structural Steel QA/QC' },
  { label: 'Standards', value: 'AWS D1.1 · ASME · WPS' },
  { label: 'Based', value: 'Ikorodu, Lagos' },
  { label: 'Sheet', value: '01 / 2026' },
]

const cellBorders = [
  '',
  'border-l pl-4',
  'border-t sm:border-t-0 sm:border-l sm:pl-4',
  'border-t border-l pl-4 sm:border-l-0 sm:pl-0 lg:border-t-0 lg:border-l lg:pl-4',
  'border-t sm:border-l sm:pl-4 lg:border-t-0',
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-name" className="relative flex min-h-[calc(100svh-4rem)] flex-col">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 sm:px-8 lg:px-12">
        {/* Meta line */}
        <div className="flex items-center justify-between border-b border-border py-3">
          <span className="label text-muted-foreground">Portfolio — 2026</span>
          <span className="label text-muted-foreground">6.60° N, 3.51° E</span>
        </div>

        {/* Name + positioning + field drawing */}
        <div className="flex flex-1 flex-col justify-center py-8 md:py-9">
          <h1
            id="hero-name"
            className="font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-[clamp(2.1rem,11.2vw,11rem)] [font-stretch:94%]"
          >
            <RevealLines lines={['Fatiha', 'Abdurrazzaq']} delay={0.05} />
          </h1>

          <div className="mt-8 grid gap-x-8 gap-y-10 md:mt-9 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-display text-[clamp(1.3rem,2.5vw,2.2rem)] font-semibold uppercase leading-[1.08] tracking-[-0.025em]">
                Civil engineer <span className="text-muted-foreground">/</span> QC &amp; weld inspection
              </p>
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-[48ch] text-[15px] leading-relaxed text-muted-foreground">
                  {profile.shortSummary} Working to AWS D1.1, ASME and WPS on structural steel.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href="#profile"
                    className="label inline-flex items-center gap-2 text-foreground underline-offset-4 hover:underline"
                  >
                    Read the profile
                    <ArrowDownRight className="size-3.5 text-signal" aria-hidden="true" />
                  </a>
                  <span className="label inline-flex items-center gap-2 text-signal">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-zest" />
                    Open to entry-level roles
                  </span>
                  <span className="label text-muted-foreground">Also known as Fatiha Agbalaya</span>
                </div>
              </Reveal>
            </div>

            <Reveal className="w-full md:col-span-5 md:ml-auto md:max-w-[440px]" delay={0.35}>
              <SteelConnectionDetail />
            </Reveal>
          </div>
        </div>

        {/* Engineering-drawing title block */}
        <Reveal delay={0.45}>
          <dl className="grid grid-cols-2 border-t border-border sm:grid-cols-3 lg:grid-cols-5">
            {titleBlock.map((cell, i) => (
              <div key={cell.label} className={`border-border py-4 pr-4 ${cellBorders[i] ?? ''}`}>
                <dt className="label text-muted-foreground">{cell.label}</dt>
                <dd className="mt-1.5 text-[14px] font-medium leading-snug">{cell.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
