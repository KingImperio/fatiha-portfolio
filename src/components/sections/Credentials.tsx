import { Reveal, RevealLines } from '@/components/reactbits'
import { SheetHeader } from '@/components/SheetHeader'
import { certifications, education } from '@/data/portfolio'

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-16 border-t border-border bg-paper-deep"
    >
      <div className="mx-auto w-full max-w-[1480px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <SheetHeader
          id="credentials-heading"
          index="05"
          title="Credentials"
          descriptor="Education · training & certifications"
        />

        <h3 className="mt-10 font-display text-[clamp(2rem,4.4vw,4.1rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em] md:mt-14">
          <RevealLines lines={['Education and', 'certifications.']} />
        </h3>

        {/* Education */}
        <Reveal>
          <div className="mt-12 md:mt-16">
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="label text-muted-foreground">Education</h4>
              <span className="label tabular-nums text-muted-foreground">02 records</span>
            </div>
            <ul className="mt-4 border-t border-foreground/20">
              {education.map((item, i) => (
                <li
                  key={item.qualification}
                  className="grid gap-x-6 gap-y-2 border-b border-foreground/15 py-6 lg:grid-cols-12"
                >
                  <span className="label pt-1.5 text-signal lg:col-span-1">
                    EDU-{String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="lg:col-span-8">
                    <p className="font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] md:text-[1.5rem]">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-[15px] text-foreground/75">{item.qualification}</p>
                  </div>
                  <div className="lg:col-span-3 lg:text-right">
                    <p className="label tabular-nums text-muted-foreground">{item.period}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Training & certifications */}
        <Reveal delay={0.05}>
          <div className="mt-14 md:mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h4 className="label text-muted-foreground">Training &amp; certifications</h4>
              <span className="label tabular-nums text-muted-foreground">IWCF · 2026</span>
            </div>

            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {certifications.map((cert, i) => (
                <article
                  key={cert.title}
                  className="relative flex h-full flex-col border border-foreground/25 bg-paper p-6 before:pointer-events-none before:absolute before:inset-[5px] before:border before:border-foreground/10 after:absolute after:left-6 after:top-0 after:z-10 after:h-[3px] after:w-10 after:bg-zest md:p-8 md:after:left-8"
                >
                  <div className="relative flex items-center justify-between gap-4 border-b border-foreground/15 pb-3">
                    <span className="label text-signal">CERT-{String(i + 1).padStart(2, '0')}</span>
                    <span className="label tabular-nums text-muted-foreground">IWCF · {cert.year}</span>
                  </div>

                  <div className="relative mt-6 flex flex-1 flex-col">
                    <span
                      aria-hidden="true"
                      className="label inline-grid size-12 shrink-0 place-items-center border border-signal text-[12px] text-signal"
                    >
                      {cert.code}
                    </span>
                    <h5 className="mt-5 max-w-[20ch] font-display text-[clamp(1.45rem,2vw,1.8rem)] font-semibold leading-[1.08] tracking-[-0.02em]">
                      {cert.title}
                    </h5>
                    <p className="mt-2 text-[15px] text-foreground/75">{cert.issuer}</p>
                    <p className="mb-6 mt-4 max-w-[58ch] text-[14.5px] leading-[1.65] text-muted-foreground">
                      {cert.detail}
                    </p>
                    <ul
                      className="mt-auto flex flex-wrap gap-1.5 border-t border-foreground/10 pt-4"
                      aria-label="Topics covered"
                    >
                      {cert.tags.map((tag) => (
                        <li
                          key={tag}
                          className="label border border-foreground/15 px-2 py-0.5 leading-5 text-foreground/70"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span
                    aria-hidden="true"
                    data-ghost="IWCF"
                    className="sheet-ghost pointer-events-none absolute bottom-2 right-4 select-none font-display text-[clamp(4rem,7vw,5.75rem)] font-extrabold uppercase leading-none tracking-[-0.05em] text-foreground/[0.055] [font-stretch:115%]"
                  />
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
