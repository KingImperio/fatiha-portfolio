import { Reveal, RevealLines } from '@/components/reactbits'
import { certifications, education } from '@/data/portfolio'

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-16 border-t border-border"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="credentials-heading" className="label text-muted-foreground">
              04 — Credentials
            </h2>
          </div>

          <div className="md:col-span-9">
            <h3 className="font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em]">
              <RevealLines lines={['Education and', 'certification.']} />
            </h3>

            {/* Education */}
            <Reveal>
              <div className="mt-14 md:mt-20">
                <h4 className="label text-muted-foreground">Education</h4>
                <ul className="mt-4 border-b border-border">
                  {education.map((item) => (
                    <li key={item.qualification} className="border-t border-border py-6">
                      <div className="grid gap-x-6 gap-y-2 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                          <p className="font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] md:text-[1.5rem]">
                            {item.institution}
                          </p>
                          <p className="mt-1 text-[15px] text-foreground/75">
                            {item.qualification}
                          </p>
                        </div>
                        <div className="lg:col-span-4 lg:text-right">
                          <p className="label text-muted-foreground">{item.period}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Certifications */}
            <Reveal delay={0.05}>
              <div className="mt-16">
                <h4 className="label text-muted-foreground">Certifications</h4>
                <ul className="mt-4 border-b border-border">
                  {certifications.map((cert, i) => (
                    <li key={cert.title} className="border-t border-border py-7">
                      <div className="grid gap-x-6 gap-y-3 lg:grid-cols-12">
                        <span className="label pt-1.5 text-signal lg:col-span-2">
                          CERT-{String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="lg:col-span-10">
                          <h5 className="font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] md:text-[1.45rem]">
                            {cert.title}
                          </h5>
                          <p className="mt-1 text-[15px] text-foreground/75">
                            {cert.issuer} · {cert.year}
                          </p>
                          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
                            {cert.detail}
                          </p>
                          <p className="label mt-4 text-muted-foreground">
                            {cert.tags.join('  /  ')}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
