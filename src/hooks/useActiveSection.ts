import { useEffect, useState } from 'react'

export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'study', label: 'Study' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const navHeight = document.querySelector('.site-nav')?.getBoundingClientRect().height || 76
      const activationLine = navHeight + 80
      let current = 'home'
      let closestDistance = Number.POSITIVE_INFINITY

      navigationItems.forEach(({ id }) => {
        const section = document.getElementById(id)
        if (!section) return
        const distance = Math.abs(section.getBoundingClientRect().top - activationLine)
        if (distance < closestDistance) {
          closestDistance = distance
          current = id
        }
      })
      setActiveSection(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return activeSection
}
