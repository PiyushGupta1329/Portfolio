import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import HeroStitch from './components/HeroStitch'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import GlobalBackground from './components/GlobalBackground'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    function handleAnchorClick(e) {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const targetId = anchor.getAttribute('href')
      if (!targetId || targetId === '#') return
      const target = document.querySelector(targetId)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: -80 })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      lenis.destroy()
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])

  return (
    <ThemeProvider>
      <GlobalBackground />
      <div className="min-h-screen">
        <Navigation />
        <main>
          <HeroStitch />
          <Experience />
          <Skills />
          <Projects />
          <Achievements />
          <Certificates />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
