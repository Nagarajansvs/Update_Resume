import { useEffect, useRef, useState } from 'react'

// Counts from 0 to the number in `value` ("100+" keeps its "+") when first seen.
export default function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null)
  const [text, setText] = useState(value)

  useEffect(() => {
    const target = parseInt(value, 10)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || Number.isNaN(target)) return
    const suffix = value.slice(String(target).length)
    let frame = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, (now - start) / duration))
        setText(Math.round(target * (1 - (1 - t) ** 3)) + suffix)
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration])

  return <strong ref={ref}>{text}</strong>
}
