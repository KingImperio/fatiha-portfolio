import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/portfolio'

export function SiteFooter() {
  return (
    <footer className="inverted bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border px-5 py-6 sm:px-8 lg:px-12">
        <p className="label text-muted-foreground">© 2026 {profile.fullName}</p>
        <p className="label hidden text-muted-foreground md:block">
          Civil Engineering · QC &amp; Weld Inspection
        </p>
        <a href="#top" className="label inline-flex items-center gap-2 text-foreground hover:text-signal">
          Back to top
          <ArrowUp className="size-3" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
