import { useEffect, useRef, useState } from "react"
import { Globe3D } from "../components/Globe3D"
import { Reveal } from "../components/Reveal"

export function GlobalPresence() {
  const root = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = root.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true)
      },
      { rootMargin: "240px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="global" ref={root} className="overflow-hidden bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-24 md:px-10 lg:grid-cols-2 lg:py-28">
        <Reveal>
          <p className="eyebrow text-gold">
            <span>05</span>
            <span className="mx-3 text-gold/60">/</span>
            Reach
          </p>
          <h2 className="display mt-5 text-[clamp(2.6rem,4.6vw,4.3rem)]">
            Connecting Indian Agriculture to Global Markets.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">
            Bringing India’s agricultural excellence closer to international markets through trusted business
            relationships and quality-focused sourcing.
          </p>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-cream/50">
            The globe is an illustration of trade, with India marked as the origin. It does not show offices, routes we
            have shipped, or destinations. Those are discussed directly with each buyer.
          </p>
          <p className="mt-8 font-serif text-3xl italic text-gold">Origin · India</p>
        </Reveal>
        <div className="relative h-[420px] md:h-[560px]">
          {visible ? <Globe3D /> : <div className="h-full w-full" />}
        </div>
      </div>
    </section>
  )
}
