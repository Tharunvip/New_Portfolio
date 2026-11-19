import { useCallback, useState } from 'react'
import { useTheme } from './hooks/useTheme'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import SideRail from './components/layout/SideRail'
import Preloader from './components/layout/Preloader'
import BackToTop from './components/layout/BackToTop'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import CustomCursor from './components/ui/CustomCursor'
import Toaster from './components/ui/Toaster'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Opportunities from './components/sections/Opportunities'
import Resume from './components/sections/Resume'
import Contact from './components/sections/Contact'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [loading, setLoading] = useState(true)
  const handleDone = useCallback(() => setLoading(false), [])

  return (
    <>
      {loading && <Preloader onDone={handleDone} />}
      <CustomCursor />
      <Toaster />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <SideRail />

      <main id="main" className={loading ? 'is-loading' : ''}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Opportunities />
        <Resume />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
    </>
  )
}
