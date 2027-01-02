import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Footer } from './components/Footer'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { Skills } from './sections/Skills'
import { Study } from './sections/Study'
import { Projects } from './sections/Projects'
import { Achievements } from './sections/Achievements'
import { Contact } from './sections/Contact'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <Hero />
      <main id="main">
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Study />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
