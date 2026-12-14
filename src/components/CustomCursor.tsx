import { useEffect, useRef } from "react"

export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
    if (!media.matches || !ring.current) return
    const element = ring.current
    element.hidden = false
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let cx = x
    let cy = y
    let frame = 0

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
    }

    const loop = () => {
      cx += (x - cx) * 0.16
      cy += (y - cy) * 0.16
      element.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      frame = requestAnimationFrame(loop)
    }

    window.addEventListener("pointermove", onMove)
    frame = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ring}
      hidden
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] -ml-3 -mt-3 h-6 w-6 rounded-full border border-gold/80"
    />
  )
}
