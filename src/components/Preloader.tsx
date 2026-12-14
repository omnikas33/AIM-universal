import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Mark } from "./Mark"

function shouldSkip() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true
  try {
    return sessionStorage.getItem("aim-seen") === "1"
  } catch {
    return false
  }
}

export function Preloader() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">(() => (shouldSkip() ? "gone" : "in"))

  useEffect(() => {
    if (phase !== "in") return
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem("aim-seen", "1")
      } catch {
        /* storage can be blocked; the intro still ends */
      }
      setPhase("out")
    }, 1600)
    return () => window.clearTimeout(timer)
  }, [phase])

  if (phase === "gone") return null

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-forest text-cream"
      initial={false}
      animate={{ y: phase === "out" ? "-100%" : "0%" }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (phase === "out") setPhase("gone")
      }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Mark className="h-16 w-16 text-cream" />
        </motion.div>
        <p className="mt-6 font-display text-2xl tracking-[0.22em]">AIM UNIVERSAL</p>
        <motion.span
          className="mt-4 block h-px w-24 origin-left bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <p className="mt-4 font-serif text-lg italic text-leaf">Pure by Nature.</p>
      </div>
    </motion.div>
  )
}
