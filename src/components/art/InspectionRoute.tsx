import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { NdtMethods } from '@/components/art/NdtMethods'
import {
  DrawingCheckPlate,
  LoadOutPlate,
  WeldProfilePlate,
  WpsCheckPlate,
} from '@/components/art/InspectionPlates'
import { inspectionSequence } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const notes: Record<string, { left: string; right: string }> = {
  'S-01': { left: 'Schematic — dimensions per project drawing', right: 'Illustrative · not project data' },
  'S-02': { left: 'Weld profile schematic — gauge checks leg length', right: 'Illustrative · no acceptance values' },
  'S-03': { left: 'Variables checked against the job WPS', right: 'Values omitted · project-specific' },
  'S-04': { left: 'UT · MPI technique schematics', right: 'Illustrative · not test data' },
  'S-05': { left: 'Load-out record schematic', right: 'Illustrative · no project tags' },
}

function StepPanel({ code }: { code: string }) {
  switch (code) {
    case 'S-01':
      return <DrawingCheckPlate />
    case 'S-02':
      return <WeldProfilePlate />
    case 'S-03':
      return <WpsCheckPlate />
    case 'S-04':
      return (
        <div className="border border-foreground/10">
          <NdtMethods />
        </div>
      )
    default:
      return <LoadOutPlate />
  }
}

/**
 * Interactive inspection route: the five-step flow from drawing check to
 * load-out. The step list drives one technical viewer; S-04 (NDT) is the
 * default because it carries the richest plate.
 */
const DEFAULT_STEP = 'S-04'
const codes = new Set(inspectionSequence.map((step) => step.code))

export function InspectionRoute({ className }: { className?: string }) {
  const [value, setValue] = useState(DEFAULT_STEP)

  // Deep link support: /?tab=S-01#experience opens that inspection plate.
  // Applied after mount so prerendered and first client renders match.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('tab')
    if (!requested || !codes.has(requested)) return
    const timer = window.setTimeout(() => setValue(requested), 0)
    return () => window.clearTimeout(timer)
  }, [])

  function handleValueChange(next: string) {
    setValue(next)
    const url = new URL(window.location.href)
    if (next === DEFAULT_STEP) {
      url.searchParams.delete('tab')
    } else {
      url.searchParams.set('tab', next)
    }
    window.history.replaceState(null, '', url)
  }

  return (
    <Tabs
      value={value}
      onValueChange={handleValueChange}
      className={cn('grid gap-6 lg:grid-cols-12 lg:gap-8', className)}
    >
      <TabsList
        aria-label="Inspection route steps"
        className="order-2 w-full flex-col items-stretch gap-x-0 gap-y-0 border-b border-foreground/15 border-b-foreground/15 lg:order-1 lg:col-span-5"
      >
        {inspectionSequence.map((step) => (
          <TabsTrigger
            key={step.code}
            value={step.code}
            className="group relative grid w-full grid-cols-[2.6rem_1fr] items-start gap-x-3 border-t border-foreground/15 px-2 py-4 text-left font-sans normal-case tracking-normal hover:bg-foreground/[0.04] data-[state=active]:bg-foreground/[0.06]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[2px] bg-signal opacity-0 transition-opacity group-data-[state=active]:opacity-100"
            />
            <span className="label pt-0.5 tabular-nums text-foreground/70 group-data-[state=active]:text-signal">
              {step.code}
            </span>
            <span className="block">
              <span className="block font-display text-[15.5px] font-semibold leading-tight tracking-[-0.01em] text-foreground/80 group-data-[state=active]:text-foreground">
                {step.title}
              </span>
              <span className="mt-1.5 block text-[13.5px] leading-relaxed text-foreground/70">
                {step.detail}
              </span>
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {inspectionSequence.map((step) => (
        <TabsContent
          key={step.code}
          value={step.code}
          className="order-1 lg:order-2 lg:col-span-7"
        >
          <div className="border border-foreground/20 bg-[#0b0d0a]">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-foreground/15 px-4 py-3 sm:px-5">
              <p className="label text-foreground">
                <span className="text-signal">{step.code}</span>
                <span aria-hidden="true" className="mx-2 text-muted-foreground">
                  /
                </span>
                {step.title}
              </p>
              <p className="label text-muted-foreground">{step.meta}</p>
            </div>

            <div className="p-3 sm:p-4">
              <StepPanel code={step.code} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-foreground/15 px-4 py-3 sm:px-5">
              <p className="label text-muted-foreground">{notes[step.code]?.left}</p>
              <p className="label text-muted-foreground">{notes[step.code]?.right}</p>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
