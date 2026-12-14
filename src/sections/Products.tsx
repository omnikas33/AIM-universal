import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { products } from "../data/products"
import { ProductCard } from "../components/ProductCard"
import { Reveal } from "../components/Reveal"

export function Products() {
  const scroller = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const onScroll = () => {
    const el = scroller.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 0)
  }

  const shift = (direction: number) => {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: direction * Math.min(el.clientWidth * 0.8, 460), behavior: "smooth" })
  }

  return (
    <section id="products" className="bg-white text-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <p className="eyebrow text-natural">
              <span className="text-gold-deep">02</span>
              <span className="mx-3 text-gold/80">/</span>
              Collection
            </p>
            <h2 className="display mt-5 text-[clamp(2.7rem,5vw,4.6rem)]">Our Premium Products</h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-md">
            <p className="text-lg leading-relaxed text-muted">Premium Indian Agricultural Products for Global Markets.</p>
            <Link to="/products" className="mt-4 inline-flex text-[11px] uppercase tracking-[0.18em] text-forest">
              View the collection
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="h-px flex-1 bg-forest/10">
            <div className="h-px origin-left bg-gold" style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => shift(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition hover:border-gold hover:bg-forest hover:text-cream"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next products"
              onClick={() => shift(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition hover:border-gold hover:bg-forest hover:text-cream"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          onScroll={onScroll}
          data-lenis-prevent-touch
          className="product-scroller mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto py-4 [perspective:1200px]"
        >
          {products.map((product, index) => (
            <div key={product.slug} className="w-[min(84vw,400px)] shrink-0 snap-start">
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
