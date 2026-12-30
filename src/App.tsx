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
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Profile />
        <Experience />
        <Expertise />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
