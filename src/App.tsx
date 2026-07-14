import './App.css'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Leadership } from './components/Leadership'
import { Nav } from './components/Nav'
import { Publications } from './components/Publications'
import { Skills } from './components/Skills'
import { Stats } from './components/Stats'
import { navLinks } from './data/content'
import { useActiveSection, useReveal } from './hooks/useReveal'
import { useTheme } from './hooks/useTheme'

function App() {
  const themeState = useTheme()
  useReveal()
  useActiveSection(navLinks.map((link) => link.href.replace('#', '')))

  return (
    <main className="portfolio-shell">
      <Nav themeState={themeState} />
      <Hero />
      <Stats />
      <About />
      <Experience />
      <Leadership />
      <Publications />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
