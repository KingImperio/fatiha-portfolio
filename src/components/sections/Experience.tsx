import { Reveal, RevealLines } from '@/components/reactbits'
import { InspectionSequence } from '@/components/art/InspectionSequence'
import { experience } from '@/data/portfolio'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="inverted scroll-mt-16 bg-background text-foreground"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="experience-heading" className="label text-muted-foreground">
              02 — Experience
            </h2>
          </div>

          <div className="md:col-span-9">
            <h3 className="font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em]">
              <RevealLines lines={['Site supervision,', 'weld inspection.']} />
            </h3>
          </div>
        </div>

        <Reveal delay={0.1}>
          <InspectionSequence />
        </Reveal>

        <div className="mt-10 md:mt-14 md:pl-[calc(25%+1.5rem)]">
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i === 0 ? 0 : 0.05}>
              <article className="grid gap-x-6 gap-y-5 border-t border-border py-10 md:grid-cols-12 md:py-12">
                <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:items-start md:gap-2">
                  <span className="label text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <span className="label text-muted-foreground">{job.period}</span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                    <h4 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em]">
                      {job.role}
                    </h4>
                    <span className="label text-muted-foreground">{job.type}</span>
                  </div>
                  <p className="mt-1 text-[16px] text-foreground/70">{job.company}</p>

                  <ul className="mt-6 max-w-[66ch] space-y-3 text-[15.5px] leading-[1.65] text-foreground/85">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3.5">
                        <span className="mt-[0.62em] size-[5px] shrink-0 bg-signal" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="label mt-6 text-muted-foreground">{job.tags.join('  /  ')}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
