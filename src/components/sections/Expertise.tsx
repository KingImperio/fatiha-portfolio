import { Reveal, RevealLines } from '@/components/reactbits'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { competencies, competencyGroups } from '@/data/portfolio'

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="expertise-heading" className="label text-muted-foreground">
              03 — Expertise
            </h2>
          </div>

          <div className="md:col-span-9">
            <h3 className="font-display text-[clamp(2rem,4.6vw,4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em]">
              <RevealLines lines={['Core competencies']} />
            </h3>

            <Tabs defaultValue="all" className="mt-10 md:mt-14">
              <TabsList aria-label="Filter competencies">
                {competencyGroups.map((group) => (
                  <TabsTrigger key={group.id} value={group.id}>
                    {group.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {competencyGroups.map((group) => {
                const rows =
                  group.id === 'all'
                    ? competencies
                    : competencies.filter((c) => c.group === group.id)
                return (
                  <TabsContent key={group.id} value={group.id}>
                    <ul className="border-b border-border">
                      {rows.map((c) => (
                        <li key={c.code} className="border-t border-border">
                          <Reveal>
                            <div className="grid gap-x-6 gap-y-2 py-6 lg:grid-cols-12 lg:py-7">
                              <span className="label pt-1.5 text-muted-foreground lg:col-span-1">
                                {c.code}
                              </span>
                              <div className="lg:col-span-7">
                                <h4 className="font-display text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] md:text-[1.45rem]">
                                  {c.title}
                                </h4>
                                <p className="mt-1.5 max-w-[56ch] text-[15px] leading-relaxed text-muted-foreground">
                                  {c.detail}
                                </p>
                              </div>
                              <p className="label pt-0.5 text-muted-foreground lg:col-span-4 lg:text-right">
                                {c.tags.join(' / ')}
                              </p>
                            </div>
                          </Reveal>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                )
              })}
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  )
}
