import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CompetencyGlyphProps {
  code: string
  className?: string
}

const baseProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
} as const

const glyphs: Record<string, ReactNode> = {
  'C-01': (
    <>
      <path d="M7 40 H41" strokeWidth="2" />
      <path d="M13 40 V16 H35 V40" />
      <path d="M10 16 H38" />
      <path d="M24 16 V24" />
      <circle cx="24" cy="27" r="2.8" fill="var(--zest)" stroke="none" />
      <path d="M19 40 V31 H29 V40" opacity="0.45" />
    </>
  ),
  'C-02': (
    <>
      <rect x="6" y="32" width="36" height="8" />
      <rect x="20" y="8" width="8" height="24" />
      <path d="M20 32 L20 22 L10 32 Z" fill="var(--zest)" stroke="none" />
      <path d="M28 32 L28 22 L38 32 Z" fill="var(--zest)" stroke="none" />
    </>
  ),
  'C-03': (
    <>
      <path d="M6 40 H42" strokeWidth="2" />
      <path d="M27 40 L34 17 L43 21 L36 40 Z" />
      <path d="M23 40 L9 32" stroke="var(--zest)" strokeWidth="2" />
      <path d="M8 25 Q12 15 16 25 T24 25" stroke="var(--zest)" strokeWidth="1.8" />
    </>
  ),
  'C-04': (
    <>
      <path d="M10 6 H30 L38 14 V42 H10 Z" />
      <path d="M30 6 V14 H38" />
      <path
        d="M16 21 H32 V24 H27 V35 H32 V38 H16 V35 H21 V24 H16 Z"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
  'C-05': (
    <>
      <rect x="11" y="8" width="24" height="34" />
      <rect x="18" y="5" width="10" height="6" fill="var(--background)" />
      <path d="M17 20 H29 M17 26 H29 M17 32 H24" opacity="0.6" />
      <path d="M26 36 L30 40 L39 31" stroke="var(--zest)" strokeWidth="2.2" />
    </>
  ),
  'C-06': (
    <>
      <path d="M24 5 L39 10 V23 C39 32 32 39 24 43 C16 39 9 32 9 23 V10 Z" />
      <path d="M17 24 L22 29 L32 18" stroke="var(--zest)" strokeWidth="2.2" />
    </>
  ),
  'C-07': (
    <>
      <rect x="8" y="9" width="32" height="26" />
      <path d="M18 41 H30 M24 35 V41" />
      <path d="M15 28 V23 M21 28 V17 M27 28 V25" stroke="var(--zest)" strokeWidth="2" />
      <path d="M33 28 V20" />
    </>
  ),
}

export function CompetencyGlyph({ code, className }: CompetencyGlyphProps) {
  const glyph = glyphs[code] ?? glyphs['C-02']
  return (
    <svg {...baseProps} className={cn('size-10 shrink-0', className)}>
      {glyph}
    </svg>
  )
}
