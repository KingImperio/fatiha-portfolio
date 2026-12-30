import { cn } from '@/lib/utils'

interface SheetHeaderProps {
  id: string
  index: string
  title: string
  descriptor: string
  total?: string
  className?: string
}

/**
 * Drawing-sheet divider used at the top of every content section.
 * Carries the document logic: sheet number, section name, descriptor, revision.
 */
export function SheetHeader({
  id,
  index,
  title,
  descriptor,
  total = '06',
  className,
}: SheetHeaderProps) {
  return (
    <div className={cn('border-b border-border', className)}>
      <div className="flex flex-col gap-1.5 py-3 sm:grid sm:grid-cols-12 sm:items-center sm:gap-x-6">
        <div className="flex items-center gap-3 sm:col-span-4">
          <span aria-hidden="true" className="h-[3px] w-5 shrink-0 bg-zest" />
          <h2 id={id} className="label whitespace-nowrap leading-none text-foreground">
            <span className="tabular-nums text-muted-foreground">
              Sht {index}/{total}
            </span>
            <span aria-hidden="true" className="mx-2 text-muted-foreground/50">
              /
            </span>
            <span>{title}</span>
          </h2>
        </div>
        <p className="label text-muted-foreground sm:col-span-5">{descriptor}</p>
        <p className="label hidden text-right text-muted-foreground sm:col-span-3 sm:block">
          Rev 2026 · Field dossier
        </p>
      </div>
    </div>
  )
}
