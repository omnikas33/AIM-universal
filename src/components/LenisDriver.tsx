import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLenis } from "lenis/react"
import { useEffect } from "react"

gsap.registerPlugin(ScrollTrigger)

export function LenisDriver({ enabled }: { enabled: boolean }) {
  const lenis = useLenis()

  useEffect(() => {
    if (!enabled || !lenis) return
    const onScroll = () => ScrollTrigger.update()
    lenis.on("scroll", onScroll)
    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      lenis.off("scroll", onScroll)
      gsap.ticker.remove(tick)
    }
  }, [enabled, lenis])

  return null
}
