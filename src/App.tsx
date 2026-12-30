import { MotionConfig } from 'motion/react'
import { ScrollProgress } from '@/components/reactbits'
import { SiteHeader } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { Profile } from '@/components/sections/Profile'
import { Experience } from '@/components/sections/Experience'
import { Expertise } from '@/components/sections/Expertise'
import { Credentials } from '@/components/sections/Credentials'
import { Contact } from '@/components/sections/Contact'
import { SiteFooter } from '@/components/sections/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <a
          href="#main"
          className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Profile />
          <Experience />
          <Expertise />
          <Credentials />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  )
}
