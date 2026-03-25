import { motion } from 'framer-motion'
import HeroStitch from './components/HeroStitch'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import GlobalBackground from './components/GlobalBackground'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <GlobalBackground />
      <div className="min-h-screen">
        <Navigation />
        <main>
<HeroStitch />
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
