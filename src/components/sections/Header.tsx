import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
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
  const [active, setActive] = useState('')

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
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-center gap-3 py-2" aria-label="Fatiha Abdurrazzaq, back to top">
          <span className="relative grid size-7 place-items-center overflow-hidden bg-foreground font-mono text-[11px] font-medium text-background">
            FA
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-zest" />
          </span>
          <span className="hidden text-[14px] font-semibold tracking-[-0.01em] sm:block">
            {profile.name}
          </span>
        </a>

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
          <nav aria-label="Mobile" className="mx-auto flex w-full max-w-[1400px] flex-col px-5 sm:px-8">
            {nav.map((item) => {
              const isActive = active === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'label flex items-center justify-between border-b border-border py-4 last:border-b-0',
                    isActive ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-1.5 rounded-full bg-signal transition-opacity',
                      isActive ? 'opacity-100' : 'opacity-0',
                    )}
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
