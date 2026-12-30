import { Reveal, RevealText } from '@/components/reactbits'
import { profile } from '@/data/portfolio'

const specs = [
  { label: 'Qualification', value: 'B.Eng. Civil Engineering, Second Class Upper (2024)' },
  { label: 'Also known as', value: 'Fatiha Agbalaya' },
  { label: 'Focus', value: 'Structural steel QA/QC, weld & NDT inspection' },
  { label: 'Environments', value: 'EPC / EPCIM project environments' },
  { label: 'Looking for', value: 'Entry-level engineering role, oil & gas focused' },
]

export function Profile() {
  return (
    <section id="profile" aria-labelledby="profile-heading" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="profile-heading" className="label text-muted-foreground">
              01 — Profile
            </h2>
          </div>

          <div className="md:col-span-9 lg:col-span-8">
            <RevealText
              text={profile.shortSummary}
              className="block mt-6 sm:mt-0 max-w-[24ch] font-display text-[clamp(1.7rem,3.3vw,2.7rem)] font-semibold leading-[1.12] tracking-[-0.025em]"
            />

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[62ch] text-[17px] leading-[1.7] text-foreground/80">
                {profile.summary}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-12 border-b border-border">
                {specs.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-border py-4 sm:grid-cols-[11rem_1fr]"
                  >
                    <dt className="label pt-1 text-muted-foreground">{row.label}</dt>
                    <dd className="text-[15px] font-medium leading-relaxed">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
