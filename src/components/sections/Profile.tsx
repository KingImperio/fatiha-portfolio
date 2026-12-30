import { Reveal, RevealText } from '@/components/reactbits'
import { SheetHeader } from '@/components/SheetHeader'
import { CareerElevation } from '@/components/art/CareerElevation'
import { profile } from '@/data/portfolio'

const specs = [
  { label: 'Qualification', value: 'B.Eng. Civil Engineering, Second Class Upper (2024)' },
  { label: 'Also known as', value: 'Fatiha Agbalaya' },
  { label: 'Focus', value: 'Structural steel QC, weld inspection & NDT support' },
  { label: 'Standards', value: 'AWS D1.1 · ASME · WPS' },
  { label: 'Environments', value: 'Comfortable in EPC / EPCIM-style project environments' },
  { label: 'Looking for', value: 'Entry-level engineering role, oil & gas focused' },
]

const record = [
  { label: 'Role', value: profile.role },
  { label: 'Base', value: profile.location },
  { label: 'Status', value: 'Open to entry-level roles', accent: true },
]

export function Profile() {
  return (
    <section id="profile" aria-labelledby="profile-heading" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto w-full max-w-[1480px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <SheetHeader
          id="profile-heading"
          index="02"
          title="Profile"
          descriptor="Personnel record · who · what · where"
        />

        <div className="mt-10 grid gap-x-10 gap-y-10 md:mt-14 lg:grid-cols-12">
          {/* Record card */}
          <aside className="lg:col-span-4">
            <Reveal>
              <div className="border border-border bg-background">
                <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
                  <span className="label text-muted-foreground">Personnel record</span>
                  <span className="label tabular-nums text-muted-foreground">Ref FAA-2026</span>
                </div>
                <div className="flex items-start gap-4 border-b border-border px-5 py-5">
                  <span className="grid size-12 shrink-0 place-items-center bg-foreground font-mono text-[13px] font-medium text-background">
                    FA
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.02em]">
                      {profile.name}
                    </p>
                    <p className="mt-1 text-[14px] text-muted-foreground">
                      Also known as {profile.altName}
                    </p>
                  </div>
                </div>
                <dl>
                  {record.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[5rem_1fr] gap-3 border-b border-border px-5 py-3.5 last:border-b-0"
                    >
                      <dt className="label pt-0.5 text-muted-foreground">{row.label}</dt>
                      {row.accent ? (
                        <dd className="flex items-start gap-2 text-[14px] font-medium leading-snug text-signal">
                          <span
                            aria-hidden="true"
                            className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-zest"
                          />
                          <span>{row.value}</span>
                        </dd>
                      ) : (
                        <dd className="text-[14px] font-medium leading-snug">{row.value}</dd>
                      )}
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </aside>

          {/* Statement + spec grid */}
          <div className="lg:col-span-8">
            <RevealText
              text="From drawing check to load-out — the inspections and records in between."
              className="block max-w-[24ch] font-display text-[clamp(1.8rem,3.4vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em]"
            />

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[62ch] text-[16.5px] leading-[1.7] text-foreground/80">
                {profile.summary}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-10 grid border-l border-t border-border sm:grid-cols-2">
                {specs.map((row) => (
                  <div key={row.label} className="border-b border-r border-border p-5">
                    <dt className="label text-muted-foreground">{row.label}</dt>
                    <dd className="mt-2 text-[15px] font-medium leading-snug">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <CareerElevation className="mt-16 border-t border-border pt-8 md:mt-20" />
        </Reveal>
      </div>
    </section>
  )
}
