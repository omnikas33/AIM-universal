import { motion, useReducedMotion } from "framer-motion"
import { useEffect, useRef } from "react"
import { fadeUp, stagger } from "../animations/motionVariants"
import { LeafGlyph } from "../components/Mark"
import { MagneticButton } from "../components/MagneticButton"

export function Hero() {
  const reduce = useReducedMotion()
  const media = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = media.current
    if (!layer) return
    const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
    if (!fine.matches) return
    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 16
      const y = (event.clientY / window.innerHeight - 0.5) * 12
      layer.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-forest-deep text-white">
      <div ref={media} className="absolute -inset-8">
        <img
          src="/images/hero.webp"
          alt="A crop field in low golden sunlight"
          className="kenburns h-full w-full object-cover"
          width={1800}
          height={1013}
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,36,22,0.9)_0%,rgba(12,36,22,0.62)_46%,rgba(12,36,22,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,36,22,0.5)_0%,transparent_30%,transparent_58%,rgba(12,36,22,0.78)_100%)]" />
      <div className="grain absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        <LeafGlyph className="leaf absolute right-[14%] top-[22%] h-20 w-12 text-leaf/80" />
        <LeafGlyph className="leaf absolute right-[8%] top-[48%] h-14 w-9 text-gold/70 [animation-delay:-3s]" />
        <LeafGlyph className="leaf absolute right-[22%] bottom-[22%] h-16 w-10 text-white/50 [animation-delay:-6s]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-32 md:px-10 lg:pb-24">
        <motion.div initial={reduce ? false : "hidden"} animate="show" variants={stagger} className="max-w-5xl">
          <motion.p variants={fadeUp} className="eyebrow text-gold">
            Indian agricultural export
          </motion.p>
          <motion.h1 variants={fadeUp} className="hero-title mt-6">
            <span className="block">From Indian Farms</span>
            <span className="block">
              to <em className="gold-italic">the World.</em>
            </span>
          </motion.h1>
          <motion.span
            className="mt-7 block h-px w-28 origin-left bg-gold"
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.p variants={fadeUp} className="mt-6 font-serif text-2xl italic text-cream md:text-[2rem]">
            Pure by Nature. Trusted by the World.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            Bringing the best of Indian agricultural produce to global markets with quality, consistency and trust.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <MagneticButton to="/#products" variant="gold">
              Explore Our Products
            </MagneticButton>
            <MagneticButton to="/contact#quote" variant="ghost">
              Get a Quote
            </MagneticButton>
          </motion.div>
        </motion.div>

        <div className="mt-12 flex items-end justify-between md:mt-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/70">Quality · Consistency · Trust</p>
          <a href="#about" className="hidden flex-col items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-white/80 md:flex">
            Scroll
            <span className="relative block h-14 w-px bg-white/25">
              <span className="scroll-dot absolute left-1/2 h-3 w-px -translate-x-1/2 bg-gold" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
