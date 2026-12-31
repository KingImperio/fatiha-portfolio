import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { profile } from '@/data/portfolio'

const nav = [
  { href: '#profile', label: 'Profile', sheet: '02' },
  { href: '#experience', label: 'Experience', sheet: '03' },
  { href: '#expertise', label: 'Expertise', sheet: '04' },
  { href: '#credentials', label: 'Credentials', sheet: '05' },
  { href: '#contact', label: 'Contact', sheet: '06' },
]

const SHEET_TOTAL = '06'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  const activeSheet = nav.find((item) => item.href === active)?.sheet ?? '01'

  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.35
      let current = ''
      for (const item of nav) {
        const el = document.getElementById(item.href.slice(1))
        if (!el) continue
        if (el.getBoundingClientRect().top + window.scrollY <= probe) {
          current = item.href
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4">
          <a href="#top" className="flex items-center gap-3 py-2" aria-label="Fatiha Abdurrazzaq, back to top">
            <span className="relative grid size-7 place-items-center overflow-hidden bg-foreground font-mono text-[11px] font-medium text-background">
              FA
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-zest" />
            </span>
            <span className="hidden text-[14px] font-semibold tracking-[-0.01em] sm:block">
              {profile.name}
            </span>
          </a>
          <span aria-hidden="true" className="hidden h-5 w-px bg-border xl:block" />
          <span className="label hidden tabular-nums text-muted-foreground xl:inline">
            Sht {activeSheet} / {SHEET_TOTAL}
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => {
            const isActive = active === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'label relative py-1 transition-colors hover:text-foreground',
                  isActive ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-signal transition-transform duration-300',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.cv}
            target="_blank"
            rel="noreferrer"
            aria-label="View CV (PDF)"
            className="label inline-flex h-10 items-center gap-1.5 border border-foreground/25 px-3.5 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          >
            CV
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center md:hidden"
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
          <nav aria-label="Mobile" className="mx-auto flex w-full max-w-[1480px] flex-col px-5 sm:px-8">
            {nav.map((item) => {
              const isActive = active === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className="grid grid-cols-[2.25rem_1fr_auto] items-center gap-4 border-b border-border py-4 last:border-b-0"
                >
                  <span className={cn('label tabular-nums', isActive ? 'text-signal' : 'text-muted-foreground')}>
                    {item.sheet}
                  </span>
                  <span
                    className={cn(
                      'font-display text-[1.5rem] font-semibold uppercase leading-none tracking-[-0.02em]',
                      isActive ? 'text-foreground' : 'text-foreground/75',
                    )}
                  >
                    {item.label}
                  </span>
                  <ArrowDownRight
                    className={cn('size-4', isActive ? 'text-signal' : 'text-muted-foreground')}
                    aria-hidden="true"
                  />
                </a>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
