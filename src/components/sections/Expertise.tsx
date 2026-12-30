import { Reveal, RevealLines } from '@/components/reactbits'
import { SheetHeader } from '@/components/SheetHeader'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CompetencyGlyph } from '@/components/art/CompetencyGlyph'
import { competencies, competencyGroups } from '@/data/portfolio'

const countFor = (id: string) =>
  id === 'all' ? competencies.length : competencies.filter((c) => c.group === id).length

const workingRefs = ['AWS D1.1', 'ASME', 'WPS', 'MPI', 'UT', 'HSE']

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto w-full max-w-[1480px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <SheetHeader
          id="expertise-heading"
          index="04"
          title="Expertise"
          descriptor="Competency matrix · codes & methods"
        />

        <Tabs
          defaultValue="all"
          className="mt-10 flex flex-col gap-8 md:mt-14 lg:grid lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0"
        >
          {/* Left rail */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[clamp(1.7rem,2.4vw,2.15rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
              <RevealLines lines={['Core', 'competencies']} />
            </h3>

            <TabsList
              aria-label="Filter competencies"
              className="-mx-5 mt-7 flex-nowrap gap-x-0 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-8 lg:flex-col lg:items-stretch lg:overflow-visible lg:border-b-0 lg:border-t lg:border-border lg:px-0"
            >
              {competencyGroups.map((group) => (
                <TabsTrigger
                  key={group.id}
                  value={group.id}
                  className="relative h-11 shrink-0 justify-between gap-3 whitespace-nowrap border-b-2 border-transparent px-1 hover:text-foreground data-[state=active]:border-signal data-[state=active]:text-foreground lg:h-auto lg:w-full lg:border-b lg:border-b-border lg:border-l-2 lg:border-l-transparent lg:px-3 lg:py-3.5 lg:data-[state=active]:border-b-border lg:data-[state=active]:border-l-signal lg:data-[state=active]:bg-paper-deep"
                >
                  <span>{group.label}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {String(countFor(group.id)).padStart(2, '0')}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Matrix */}
          <div className="lg:col-span-9">
            <div className="label hidden grid-cols-12 gap-x-6 border-b border-border pb-2.5 text-muted-foreground lg:grid">
              <span className="col-span-2">Ref</span>
              <span className="col-span-6">Competency</span>
              <span className="col-span-4">Codes &amp; methods</span>
            </div>

            {competencyGroups.map((group) => {
              const rows =
                group.id === 'all'
                  ? competencies
                  : competencies.filter((c) => c.group === group.id)
              return (
                <TabsContent key={group.id} value={group.id} className="mt-0">
                  <ul className="border-t border-border lg:border-t-0">
                    {rows.map((c) => (
                      <li
                        key={c.code}
                        className="group grid gap-x-6 gap-y-3 border-b border-border py-6 transition-colors hover:bg-paper-deep/60 lg:grid-cols-12 lg:py-7"
                      >
                        <div className="flex items-center gap-3 lg:col-span-2 lg:items-start lg:pt-1">
                          <CompetencyGlyph code={c.code} className="size-9 lg:size-10" />
                          <span className="label pt-1 text-muted-foreground group-hover:text-signal">
                            {c.code}
                          </span>
                        </div>
                        <div className="lg:col-span-6">
                          <h4 className="font-display text-[1.3rem] font-semibold leading-[1.2] tracking-[-0.015em] md:text-[1.5rem]">
                            {c.title}
                          </h4>
                          <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
                            {c.detail}
                          </p>
                        </div>
                        <ul
                          className="flex flex-wrap content-start gap-1.5 lg:col-span-4 lg:pt-1"
                          aria-label="Codes and methods"
                        >
                          {c.tags.map((tag) => (
                            <li
                              key={tag}
                              className="label border border-border bg-paper/60 px-2 py-0.5 leading-5 text-foreground/70"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              )
            })}
          </div>
        </Tabs>

        {/* Working references */}
        <Reveal delay={0.05}>
          <div className="mt-14 grid items-baseline gap-x-6 gap-y-4 border-t border-border pt-6 md:mt-20 lg:grid-cols-12">
            <p className="label text-muted-foreground lg:col-span-3">Working references</p>
            <p className="font-display text-[clamp(1.35rem,2.8vw,2.5rem)] font-semibold uppercase leading-none tracking-[-0.02em] lg:col-span-9">
              {workingRefs.map((ref, i) => (
                <span key={ref}>
                  {i > 0 && <span className="mx-2 text-signal sm:mx-3.5">/</span>}
                  {ref}
                </span>
              ))}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
