import { useEffect, useState } from 'react'
import { navigationItems, useActiveSection } from '../hooks/useActiveSection'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const activeSection = useActiveSection()

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [])

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    setOpen(false)
    history.pushState(null, '', `#${id}`)
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="navLinks"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen((value) => !value)}
      >
        Menu
      </button>
      <div className={`nav-links${open ? ' open' : ''}`} id="navLinks">
        {navigationItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? 'active' : ''}
            aria-current={activeSection === item.id ? 'page' : undefined}
            onClick={(event) => handleLinkClick(event, item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
