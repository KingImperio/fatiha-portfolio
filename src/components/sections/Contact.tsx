import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Phone } from 'lucide-react'
import { Magnetic, Reveal, RevealLines } from '@/components/reactbits'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/portfolio'

const emailSubject = encodeURIComponent('Engineering opportunity for Fatiha')
const mailto = `mailto:${profile.email}?subject=${emailSubject}`
const tel = `tel:${profile.phone.replace(/[^+\d]/g, '')}`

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
      className="inverted scroll-mt-16 bg-background text-foreground"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="contact-heading" className="label text-muted-foreground">
            05 — Contact
          </h2>
          <span className="label inline-flex items-center gap-2 text-signal">
            <span aria-hidden="true" className="size-2 rounded-full bg-zest" />
            Open to entry-level roles
          </span>
        </div>

        <h3 className="mt-10 font-display text-[clamp(3.2rem,10vw,8.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em]">
          <RevealLines lines={["Let's talk."]} />
        </h3>

        <Reveal delay={0.1}>
          <a
            href={mailto}
            className="underline-link mt-10 inline-flex max-w-full items-baseline gap-2 font-display text-[clamp(1.2rem,3.4vw,2.6rem)] font-semibold tracking-[-0.02em] break-words sm:gap-3"
          >
            {profile.email}
            <ArrowUpRight className="size-[0.7em] shrink-0 -translate-y-[0.1em] text-signal" aria-hidden="true" />
          </a>
        </Reveal>

        <dl className="mt-14 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
          <div>
            <dt className="label text-muted-foreground">Phone</dt>
            <dd className="mt-2 text-[17px] font-medium">
              <a href={tel} className="underline-link">
                {profile.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label text-muted-foreground">Location</dt>
            <dd className="mt-2 text-[17px] font-medium">{profile.location}</dd>
          </div>
          <div>
            <dt className="label text-muted-foreground">Availability</dt>
            <dd className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-foreground/75">
              Entry-level engineering roles, oil &amp; gas / EPC focused.
            </dd>
          </div>
        </dl>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Magnetic>
            <Button variant="signal" size="lg" asChild>
              <a href={mailto}>
                Send email
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </Magnetic>
          <Button variant="outline" size="lg" onClick={copyEmail}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy email'}
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a href={tel}>
              <Phone aria-hidden="true" />
              Call
            </a>
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a href={profile.cv} download="Fatiha-Abdurrazzaq-CV.pdf">
              Download CV
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>
      </div>
    </section>
  )
}
