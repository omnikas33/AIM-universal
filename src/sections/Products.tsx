import { ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react"
import { Link } from "react-router-dom"
import { ProductCard } from "../components/ProductCard"
import { Reveal } from "../components/Reveal"
import { products } from "../data/products"
import { useI18n } from "../i18n"

export function Products() {
  const viewport = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [maxIndex, setMaxIndex] = useState(0)
  const [step, setStep] = useState(0)
  const drag = useRef({ id: -1, x: 0, y: 0, axis: "" as "" | "x" | "y" })
  const suppressClick = useRef(false)
  const { copy } = useI18n()

  const measure = useCallback(() => {
    const root = viewport.current
    const card = root?.querySelector<HTMLElement>("[data-card]")
    if (!root || !card) return
    const styles = getComputedStyle(root.querySelector("[data-track]") ?? root)
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 24
    const nextStep = card.offsetWidth + gap
    const visible = Math.max(1, Math.floor((root.clientWidth + gap) / nextStep))
    const nextMax = Math.max(0, products.length - visible)
    setStep(nextStep)
    setMaxIndex(nextMax)
    setIndex((current) => Math.min(current, nextMax))
  }, [])

  useEffect(() => {
    measure()
    const root = viewport.current
    if (!root) return
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    return () => observer.disconnect()
  }, [measure])

  const go = (direction: number) => {
    setIndex((current) => Math.max(0, Math.min(maxIndex, current + direction)))
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: "" }
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (current.id !== event.pointerId || current.axis === "y") return
    const dx = event.clientX - current.x
    const dy = event.clientY - current.y
    if (!current.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      current.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"
      if (current.axis === "y") return
      event.currentTarget.setPointerCapture(event.pointerId)
    }
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (current.id !== event.pointerId) return
    if (current.axis === "x") {
      const dx = event.clientX - current.x
      if (dx <= -48) go(1)
      else if (dx >= 48) go(-1)
      suppressClick.current = Math.abs(dx) > 8
    }
    drag.current.id = -1
  }

  const onClickCapture = (event: ReactMouseEvent) => {
    if (!suppressClick.current) return
    event.preventDefault()
    event.stopPropagation()
    suppressClick.current = false
  }

  const progress = maxIndex === 0 ? 1 : index / maxIndex

  return (
    <section id="products" className="bg-white text-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <p className="eyebrow text-natural">
              <span className="text-gold-deep">02</span>
              <span className="mx-3 text-gold/80">/</span>
              {copy.products.kicker}
            </p>
            <h2 className="display mt-5 text-[clamp(2.7rem,5vw,4.6rem)]">{copy.products.title}</h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-md">
            <p className="text-lg leading-relaxed text-muted">{copy.products.sub}</p>
            <Link to="/products" className="mt-4 inline-flex text-[11px] uppercase tracking-[0.18em] text-forest">
              {copy.products.view}
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="h-px flex-1 bg-forest/10" aria-hidden="true">
            <div className="h-px origin-left bg-gold" style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={copy.products.prev}
              onClick={() => go(-1)}
              disabled={index === 0}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition hover:border-gold hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={copy.products.next}
              onClick={() => go(1)}
              disabled={index >= maxIndex}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition hover:border-gold hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={viewport}
          className="mt-8 overflow-hidden py-4"
          style={{ touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
        >
          <div
            data-track
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translate3d(${-index * step}px, 0, 0)` }}
          >
            {products.map((product, productIndex) => (
              <div key={product.slug} data-card className="w-[min(84vw,400px)] shrink-0">
                <ProductCard product={product} index={productIndex} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
