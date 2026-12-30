import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import { Magnetic, Reveal, RevealLines } from '@/components/reactbits'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/portfolio'

export function Contact() {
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
          <span className="label text-signal">Open to entry-level roles</span>
        </div>

        <h3 className="mt-10 font-display text-[clamp(3.2rem,10vw,8.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em]">
          <RevealLines lines={["Let's talk."]} />
        </h3>

        <Reveal delay={0.1}>
          <a
            href={`mailto:${profile.email}`}
            className="underline-link mt-10 inline-flex max-w-full items-baseline gap-2 font-display text-[clamp(1.2rem,3.4vw,2.6rem)] font-semibold tracking-[-0.02em] break-all sm:gap-3"
          >
            {profile.email}
            <ArrowUpRight className="size-[0.7em] shrink-0 -translate-y-[0.1em] text-signal" aria-hidden="true" />
          </a>
        </Reveal>

        <dl className="mt-14 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
          <div>
            <dt className="label text-muted-foreground">Phone</dt>
            <dd className="mt-2 text-[17px] font-medium">
              <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className="underline-link">
                {profile.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label text-muted-foreground">Location</dt>
            <dd className="mt-2 text-[17px] font-medium">{profile.location}</dd>
          </div>
          <div>
            <dt className="label text-muted-foreground">Address</dt>
            <dd className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-foreground/75">
              {profile.address}
            </dd>
          </div>
        </dl>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Magnetic>
            <Button variant="signal" size="lg" asChild>
              <a href={`mailto:${profile.email}`}>
                Send email
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </Magnetic>
          <Button variant="outline" size="lg" asChild>
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>
              <Phone aria-hidden="true" />
              Call
            </a>
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a href={profile.cv} target="_blank" rel="noreferrer">
              Download CV
              <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
