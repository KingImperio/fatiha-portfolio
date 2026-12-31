import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Contact as ContactIcon,
  Copy,
  Phone,
  Send,
} from 'lucide-react'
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

const inputClass =
  'w-full border border-foreground/25 bg-background px-3 py-3 text-[15px] leading-snug text-foreground placeholder:text-muted-foreground transition-colors focus:border-signal'

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [fallbackMailto, setFallbackMailto] = useState(mailto)

  async function copyEmail() {
    let ok = false
    try {
      await navigator.clipboard.writeText(profile.email)
      ok = true
    } catch {
      // Older browsers / blocked clipboard: fall back to a temporary selection.
      const area = document.createElement('textarea')
      area.value = profile.email
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      document.body.removeChild(area)
    }
    // Clipboard blocked entirely — the mailto link beside it still works.
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    // Honeypot: pretend success for bots without sending anything.
    if (String(data.get('bot-field') ?? '') !== '') {
      setStatus('sent')
      return
    }

    const fallbackBody = `Name: ${name}\nEmail: ${email}\n\n${message}`
    setFallbackMailto(
      `mailto:${profile.email}?subject=${encodeURIComponent(`Engineering enquiry from ${name || 'the portfolio'}`)}&body=${encodeURIComponent(fallbackBody)}`,
    )

    setStatus('sending')
    try {
      const payload = new URLSearchParams()
      payload.set('form-name', 'enquiry')
      payload.set('name', name)
      payload.set('email', email)
      payload.set('message', message)
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      })
      if (!response.ok) throw new Error(`Enquiry endpoint returned ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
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
              <p className="mt-4">
                <a
                  href={tel}
                  className="label inline-flex items-center gap-2 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  <Phone className="size-3.5 text-signal" aria-hidden="true" />
                  Call {profile.phone}
                </a>
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="no-print mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                <Button variant="signal" size="lg" asChild className="h-12 px-3 sm:px-6 md:h-14">
                  <a href={mailto}>
                    Send email
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild className="h-12 px-3 sm:px-6 md:h-14">
                  <a href={profile.cv} download="Fatiha-Abdurrazzaq-CV.pdf">
                    Download CV
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="h-12 border-foreground/20 px-3 sm:px-6 md:h-14"
                >
                  <a href={profile.vcard} download="Fatiha-Abdurrazzaq.vcf">
                    <ContactIcon aria-hidden="true" />
                    Save contact
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={copyEmail}
                  className="h-12 border-foreground/20 px-3 sm:px-6 md:h-14"
                >
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy email'}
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

        {/* Enquiry form (Netlify Forms; mailto fallback on mirrors/static hosts) */}
        <Reveal className="no-print mt-14 md:mt-20" delay={0.05}>
          <div
            id="enquiry"
            className="grid scroll-mt-24 gap-8 border border-foreground/20 bg-card p-5 sm:p-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <p className="label text-signal">RFI-01 / Enquiry form</p>
              <h3 className="mt-3 font-display text-[clamp(1.7rem,2.4vw,2.15rem)] font-semibold uppercase leading-[0.98] tracking-[-0.03em]">
                Send a short brief.
              </h3>
              <p className="mt-4 max-w-[36ch] text-[14.5px] leading-relaxed text-muted-foreground">
                A role, a project question or a request for the CV — it lands straight in the
                inbox. Prefer email? Write to{' '}
                <a href={mailto} className="underline underline-offset-4 hover:text-foreground">
                  {profile.email}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-8">
              {/* Netlify registers the form from the hidden static declaration in index.html.
                  Keep this form free of data-netlify/netlify-honeypot: Netlify strips those
                  attributes from served HTML, which would cause a hydration mismatch. */}
              {status === 'sent' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full flex-col items-start justify-center border border-foreground/15 bg-background p-6 sm:p-8"
                >
                  <span className="grid size-10 place-items-center border border-signal text-signal">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-display text-[1.6rem] font-semibold uppercase leading-none tracking-[-0.02em]">
                    Enquiry received.
                  </p>
                  <p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-muted-foreground">
                    Thank you — Fatiha will reply to the email address you provided.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="label mt-6 inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-foreground transition-colors hover:border-signal hover:text-signal"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form
                  name="enquiry"
                  method="POST"
                  onSubmit={handleSubmit}
                  className="grid gap-5"
                >
                  <input type="hidden" name="form-name" value="enquiry" />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Do not fill this out if you are human: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                    </label>
                  </p>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="grid gap-2">
                      <span className="label text-muted-foreground">Name</span>
                      <input
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </label>
                    <label className="grid gap-2">
                      <span className="label text-muted-foreground">Email</span>
                      <input
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <label className="grid gap-2">
                    <span className="label text-muted-foreground">Message</span>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="Role, company, location and timing — or a question about the work."
                      className={`${inputClass} resize-y`}
                    />
                  </label>

                  {status === 'error' && (
                    <p
                      role="alert"
                      className="border-l-2 border-signal bg-background px-4 py-3 text-[14px] leading-relaxed text-foreground"
                    >
                      The form couldn’t send from this browser.{' '}
                      <a
                        href={fallbackMailto}
                        className="font-medium text-signal underline underline-offset-4"
                      >
                        Open a pre-filled email instead
                      </a>{' '}
                      or write to{' '}
                      <a
                        href={mailto}
                        className="font-medium text-signal underline underline-offset-4"
                      >
                        {profile.email}
                      </a>
                      .
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <Button
                      type="submit"
                      variant="signal"
                      size="lg"
                      disabled={status === 'sending'}
                      className="h-12 md:h-14"
                    >
                      {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                      <Send aria-hidden="true" />
                    </Button>
                    <p className="label text-muted-foreground">
                      Straight to Fatiha’s inbox
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>

        {/* Footer title block */}
        <footer className="mt-16 md:mt-24">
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
              <p className="label tabular-nums text-muted-foreground">
                <span className="block sm:inline">Sheet 06/06</span>
                <span className="hidden sm:inline"> · </span>
                <span className="block sm:inline">Rev 2026.1</span>
              </p>
            </div>
            <div className="no-print border-l border-t border-foreground/15 py-5 pl-4 lg:border-t-0">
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
