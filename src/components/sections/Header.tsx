import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ScrollProgress } from '@/components/reactbits'
import { profile } from '@/data/portfolio'

const nav = [
  { href: '#profile', label: 'Profile' },
  { href: '#experience', label: 'Experience' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <ScrollProgress />
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-center gap-3" aria-label="Fatiha Abdurrazzaq, back to top">
          <span className="grid size-7 place-items-center bg-foreground font-mono text-[11px] font-medium text-background">
            FA
          </span>
          <span className="hidden text-[14px] font-semibold tracking-[-0.01em] sm:block">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="label text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            className="label inline-flex h-9 items-center gap-1.5 border border-foreground/25 px-3 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            CV
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="ml-1 grid size-9 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex w-full max-w-[1400px] flex-col px-5 sm:px-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="label border-b border-border py-4 text-foreground last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
