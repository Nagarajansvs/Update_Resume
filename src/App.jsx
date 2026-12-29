import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import KineticStrip from './components/KineticStrip.jsx'
import Parallax from './components/Parallax.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useReveal from './hooks/useReveal.js'
import useScrollEffects from './hooks/useScrollEffects.js'

export default function App() {
  useReveal()
  useScrollEffects()
  return (
    <>
      <Parallax />
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <KineticStrip />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
