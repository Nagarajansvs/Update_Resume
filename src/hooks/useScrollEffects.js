import { useEffect } from 'react'

const clamp = (n) => Math.min(1, Math.max(0, n))

// Scroll-linked effects, updated at most once per frame:
//  .scroll-progress  bar at the top of the page
//  .hero-photo       slow parallax
//  .hero-scene       3D scene turns away as you scroll, pauses off screen
//  .px-layer         parallax background layers, each at its own speed
//  .hero-copy        hero text drifts up while the photo lags behind
//  .kinetic-row      large type sliding sideways
//  .jobs-rail i      timeline line that fills while you read
// Mouse effects: soft light on every .fx-card, 3D hero tilt, magnetic buttons.
export default function useScrollEffects() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const bar = document.querySelector('.scroll-progress')
    const photo = document.querySelector('.hero-photo img')
    const rail = document.querySelector('.jobs-rail')
    const hero = document.querySelector('.hero')
    const scene = document.querySelector('.hero-scene')
    const copy = document.querySelector('.hero-copy')
    const layers = [...document.querySelectorAll('.px-layer')]
    const strip = document.querySelector('.kinetic-strip')
    let frame = 0
    let magnet = null

    const update = () => {
      frame = 0
      const y = window.scrollY
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      const box = rail.getBoundingClientRect()
      bar.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`
      rail.firstElementChild.style.transform = `scaleY(${clamp((vh * 0.6 - box.top) / box.height)})`
      scene.classList.toggle('is-paused', scene.getBoundingClientRect().bottom < 0)
      if (!reduced && max > 0) {
        layers.forEach((l) => {
          l.style.transform = `translate3d(0, ${(-clamp(y / max) * l.dataset.depth * vh) / 100}px, 0)`
        })
      }
      const s = strip.getBoundingClientRect()
      if (!reduced && s.top < vh && s.bottom > 0) {
        const shift = clamp((vh - s.top) / (vh + s.height)) * 18
        strip.children[0].style.transform = `translateX(${-shift}%)`
        strip.children[1].style.transform = `translateX(${shift - 22}%)`
      }
      if (!reduced && y < vh * 1.5) {
        copy.style.transform = `translateY(${y * -0.08}px)`
        scene.style.setProperty('--py', `${y * 0.12}px`)
        scene.style.setProperty('--sy', `${clamp(y / vh) * -28}deg`)
        photo.style.transform = `translateY(${clamp(y / vh) * 5}%) scale(1.12)`
      }
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const release = () => {
      if (magnet) magnet.style.translate = ''
      magnet = null
    }
    const onPointer = (e) => {
      if (!reduced && e.pointerType === 'mouse') {
        if (hero.contains(e.target)) {
          scene.style.setProperty('--ry', `${(e.clientX / window.innerWidth - 0.5) * 26}deg`)
          scene.style.setProperty('--rx', `${(0.5 - e.clientY / window.innerHeight) * 18}deg`)
        }
        const btn = e.target.closest?.('.btn')
        if (btn !== magnet) release()
        if (btn) {
          magnet = btn
          const b = btn.getBoundingClientRect()
          const pull = (d, max) => Math.max(-max, Math.min(max, d * 0.18))
          btn.style.translate = `${pull(e.clientX - b.left - b.width / 2, 8)}px ${pull(e.clientY - b.top - b.height / 2, 5)}px`
        }
      }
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
