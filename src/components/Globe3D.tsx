import { lazy, Suspense, useEffect, useState } from "react"

const GlobeCanvas = lazy(() => import("./GlobeCanvas"))

export function GlobeFallback() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full border border-gold/30" />
      <div className="absolute inset-[18%] rounded-full border border-leaf/25" />
      <div className="absolute inset-[30%] rounded-full border border-white/10" />
      <div className="globe-orbit absolute inset-[8%] rounded-full border border-dashed border-gold/40" />
      <span className="absolute left-[58%] top-[42%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_18px_#E9C735]" />
      <span className="absolute left-[58%] top-[48%] -translate-x-1/2 font-serif text-sm italic text-gold">India</span>
      <span className="absolute bottom-2 left-0 right-0 text-center text-[11px] uppercase tracking-[0.22em] text-cream/50">
        Origin · India
      </span>
    </div>
  )
}

export function Globe3D() {
  const [mode, setMode] = useState<"pending" | "full" | "lite">("pending")

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)")
    const update = () => setMode(media.matches ? "lite" : "full")
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  if (mode !== "full") return <GlobeFallback />

  return (
    <Suspense fallback={<GlobeFallback />}>
      <div className="h-full w-full" aria-hidden="true">
        <GlobeCanvas />
      </div>
    </Suspense>
  )
}
