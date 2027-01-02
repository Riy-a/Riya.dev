import { AnimatedCharacter } from './AnimatedCharacter'
import { Button } from './Button'
import { SocialLinks } from './SocialLinks'

export function Hero() {
  return (
    <header className="hero" id="home">
      <div className="copy">
        <p className="hero-role">Software Engineer · Visa</p>
        <h1>
          Riya <em>Singh.</em>
        </h1>
        <p className="hero-intro">I build and debug backend and full-stack systems for payments.</p>
        <p className="hero-support">
          Software engineer at Visa, working across frontend applications, backend services, databases, and engineering
          tools.
        </p>
        <div className="hero-actions">
          <Button href="#projects">View Projects</Button>
          <Button href="#about" secondary>
            About Me
          </Button>
          <Button href="/assets/documents/Riya_Singh_Resume.pdf" secondary download="Riya_Singh_Resume.pdf">
            Download Resume
          </Button>
          <Button href="#contact" secondary>
            Let’s Connect
          </Button>
        </div>
        <SocialLinks />
        <a className="hint" href="#about">
          Scroll to explore
        </a>
      </div>
      <AnimatedCharacter />
      <div className="desk-shadow" />
    </header>
  )
}
