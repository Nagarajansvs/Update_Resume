import { useEffect } from 'react'

const clamp = (n) => Math.min(1, Math.max(0, n))

// Scroll-linked effects, updated at most once per frame:
//  .scroll-progress  bar at the top of the page
//  .hero-photo       slow parallax
//  .jobs-rail i      timeline line that fills while you read
// Plus the soft light that follows the mouse on every .fx-card.
export default function useScrollEffects() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const bar = document.querySelector('.scroll-progress')
    const photo = document.querySelector('.hero-photo img')
    const rail = document.querySelector('.jobs-rail')
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      const box = rail.getBoundingClientRect()
      bar.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`
      rail.firstElementChild.style.transform = `scaleY(${clamp((vh * 0.6 - box.top) / box.height)})`
      if (!reduced && y < vh * 1.5) {
        photo.style.transform = `translateY(${clamp(y / vh) * 5}%) scale(1.12)`
      }
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onPointer = (e) => {
      const card = e.target.closest?.('.fx-card')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--x', `${e.clientX - r.left}px`)
      card.style.setProperty('--y', `${e.clientY - r.top}px`)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    document.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      document.removeEventListener('pointermove', onPointer)
    }
  }, [])
}
