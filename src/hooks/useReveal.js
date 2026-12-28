import { useEffect } from 'react'

// Adds `.is-visible` to every `.reveal` element when it scrolls into view.
// Also picks up elements added later (project filters, "Load more").
export default function useReveal() {
  useEffect(() => {
    const show = (el) => el.classList.add('is-visible')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          show(e.target)
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -70px 0px' }
    )
    const scan = () =>
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el))

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
