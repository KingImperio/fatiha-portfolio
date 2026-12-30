import { Reveal, RevealLines } from '@/components/reactbits'
import { SheetHeader } from '@/components/SheetHeader'
import { InspectionRoute } from '@/components/art/InspectionRoute'
import { experience } from '@/data/portfolio'

const mainRoles = experience.filter((job) => job.type !== 'Additional Experience')
const additionalRoles = experience.filter((job) => job.type === 'Additional Experience')

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="inverted blueprint-grid scroll-mt-16 bg-background text-foreground"
    >
      <div className="mx-auto w-full max-w-[1480px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <SheetHeader
          id="experience-heading"
          index="03"
          title="Experience"
          descriptor="Role ledger & inspection route"
        />

        <div className="mt-10 grid gap-x-10 gap-y-6 md:mt-14 lg:grid-cols-12">
          <h3 className="font-display text-[clamp(2.1rem,4.8vw,4.6rem)] font-semibold uppercase leading-[0.94] tracking-[-0.035em] lg:col-span-7">
            <RevealLines lines={['From drawing check', 'to load-out.']} />
          </h3>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-foreground/70 lg:col-span-5 lg:self-end lg:justify-self-end">
            Five steps, from drawing check to load-out, drawn from the QC Inspector role at Dorman
            Long Engineering.
          </p>
        </div>

        <Reveal delay={0.1}>
          <InspectionRoute className="mt-10 md:mt-14" />
        </Reveal>

        {/* Main role ledger */}
        <div className="mt-16 md:mt-24">
          {mainRoles.map((job, i) => (
            <Reveal key={job.role} delay={i === 0 ? 0 : 0.05}>
              <article
                className={`grid gap-x-6 gap-y-5 py-9 md:grid-cols-12 md:py-12 ${
                  i === 0 ? 'border-t-2 border-t-signal' : 'border-t border-foreground/15'
                }`}
              >
                <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:items-start md:gap-2">
                  <span className="label text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <span className="label tabular-nums text-muted-foreground">{job.period}</span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                    <h4 className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em]">
                      {job.role}
                    </h4>
                    <span className="label text-muted-foreground">{job.type}</span>
                  </div>
                  <p className="mt-1 text-[16px] text-foreground/70">{job.company}</p>

                  <ul className="mt-6 max-w-[66ch] space-y-3 text-[15.5px] leading-[1.65] text-foreground/85">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="grid grid-cols-[6px_1fr] gap-x-3.5">
                        <span aria-hidden="true" className="mt-[0.62em] size-[5px] bg-signal" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Standards and methods">
                    {job.tags.map((tag) => (
                      <li
                        key={tag}
                        className="label border border-foreground/20 px-2 py-0.5 leading-5 text-foreground/65"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Additional experience band */}
        {additionalRoles.length > 0 && (
          <div className="mt-14 grid gap-x-6 gap-y-4 border-t border-foreground/15 pt-8 md:grid-cols-12">
            <p className="label text-muted-foreground md:col-span-3">Additional experience</p>
            <div className="md:col-span-9">
              {additionalRoles.map((job) => (
                <Reveal key={job.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                    <h4 className="font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.02em]">
                      {job.role}
                    </h4>
                    <span className="label tabular-nums text-muted-foreground">{job.period}</span>
                  </div>
                  <p className="mt-1 text-[15px] text-foreground/65">{job.company}</p>
                  <ul className="mt-4 max-w-[66ch] space-y-2.5 text-[14.5px] leading-[1.65] text-foreground/75">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="grid grid-cols-[6px_1fr] gap-x-3.5">
                        <span aria-hidden="true" className="mt-[0.62em] size-[5px] bg-signal" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
