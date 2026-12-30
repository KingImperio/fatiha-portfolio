import { useState } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Phone } from 'lucide-react'
import { Reveal, RevealLines } from '@/components/reactbits'
import { Button } from '@/components/ui/button'
import { SheetHeader } from '@/components/SheetHeader'
import { AvailabilityStamp } from '@/components/art/AvailabilityStamp'
import { profile } from '@/data/portfolio'

const emailSubject = encodeURIComponent('Engineering opportunity for Fatiha')
const mailto = `mailto:${profile.email}?subject=${emailSubject}`
const tel = `tel:${profile.phone.replace(/[^+\d]/g, '')}`

const enquiryRows = [
  { label: 'Attention', value: 'Fatiha Abdurrazzaq' },
  { label: 'Subject', value: 'Engineering opportunity' },
  { label: 'Scope', value: 'Entry-level · Oil & gas / EPC' },
  { label: 'Based', value: 'Ikorodu, Lagos' },
  { label: 'Status', value: 'Open to entry-level roles', accent: true },
]

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard blocked — the mailto link beside it still works.
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="inverted blueprint-grid scroll-mt-16 bg-background text-foreground"
    >
      <div className="mx-auto w-full max-w-[1480px] px-5 pt-16 sm:px-8 md:pt-24 lg:px-12">
        <SheetHeader
          id="contact-heading"
          index="06"
          title="Contact"
          descriptor="Site instruction & enquiry"
        />

        <div className="mt-10 grid gap-x-10 gap-y-14 md:mt-16 lg:grid-cols-12">
          {/* Statement + actions */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-[clamp(2.7rem,7.4vw,7.4rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.045em]">
              <RevealLines lines={['Ready for', 'the next', 'inspection.']} />
            </h3>

            <Reveal delay={0.1}>
              <a
                href={mailto}
                className="underline-link mt-8 inline-flex max-w-full items-baseline gap-2 break-words font-display text-[clamp(1.15rem,2.9vw,2.4rem)] font-semibold tracking-[-0.02em] sm:gap-3"
              >
                {profile.email}
                <ArrowUpRight
                  className="size-[0.7em] shrink-0 -translate-y-[0.1em] text-signal"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                <Button variant="signal" size="lg" asChild className="h-12 md:h-14">
                  <a href={mailto}>
                    Send email
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild className="h-12 md:h-14">
                  <a href={profile.cv} download="Fatiha-Abdurrazzaq-CV.pdf">
                    Download CV
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={copyEmail}
                  className="h-12 border-foreground/20 md:h-14"
                >
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy email'}
                </Button>
                <Button variant="outline" size="lg" asChild className="h-12 border-foreground/20 md:h-14">
                  <a href={tel}>
                    <Phone aria-hidden="true" />
                    Call
                  </a>
                </Button>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Enquiry sheet */}
          <Reveal className="lg:col-span-5" delay={0.2}>
            <div className="relative mt-6 sm:mt-8 lg:mt-0">
              <AvailabilityStamp className="absolute -top-12 right-2 z-10 sm:-top-14 sm:right-4" />

              <div className="relative border border-foreground/20 bg-card">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-signal" />

                <div className="flex items-center justify-between gap-4 border-b border-foreground/15 py-4 pl-5 pr-32 sm:pr-40">
                  <p className="label text-foreground/80">Enquiry sheet</p>
                </div>

                <dl>
                  {enquiryRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[6rem_1fr] gap-4 border-b border-foreground/15 px-5 py-3.5 last:border-b-0"
                    >
                      <dt className="label pt-0.5 text-muted-foreground">{row.label}</dt>
                      {row.accent ? (
                        <dd className="flex items-start gap-2 text-[14.5px] font-medium leading-snug text-signal">
                          <span
                            aria-hidden="true"
                            className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-zest"
                          />
                          <span>{row.value}</span>
                        </dd>
                      ) : (
                        <dd className="text-[14.5px] font-medium leading-snug">{row.value}</dd>
                      )}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Footer title block */}
        <footer role="contentinfo" className="mt-16 md:mt-24">
          <div className="grid grid-cols-2 border-t border-foreground/15 lg:grid-cols-4">
            <div className="py-5 pr-4">
              <p className="label text-muted-foreground">© 2026 Fatiha Abdurrazzaq</p>
            </div>
            <div className="border-l border-foreground/15 py-5 pl-4 pr-4">
              <p className="label text-muted-foreground">
                Civil Engineering · QC &amp; Weld Inspection
              </p>
            </div>
            <div className="border-t border-foreground/15 py-5 pr-4 lg:border-l lg:border-t-0 lg:pl-4">
              <p className="label tabular-nums text-muted-foreground">Sheet 06 / 06 · Rev 2026</p>
            </div>
            <div className="border-l border-t border-foreground/15 py-5 pl-4 lg:border-t-0">
              <a
                href="#top"
                className="label inline-flex items-center gap-2 text-foreground transition-colors hover:text-signal"
              >
                Back to top
                <ArrowUp className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
