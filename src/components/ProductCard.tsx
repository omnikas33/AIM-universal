import { ArrowUpRight } from "lucide-react"
import type { MouseEvent } from "react"
import { Link } from "react-router-dom"
import type { Product } from "../data/products"
import { useMediaQuery } from "../hooks/useMediaQuery"
import { useI18n, useLocalizedProduct } from "../i18n"

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const canTilt = useMediaQuery("(hover: hover) and (pointer: fine)")
  const { copy } = useI18n()
  const item = useLocalizedProduct(product)
  const label = String(index + 1).padStart(2, "0")

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (!canTilt) return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`
  }

  const onLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg)"
  }

  return (
    <article
      className="group h-full bg-white transition duration-300 [transform-style:preserve-3d]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <Link to={`/products/${product.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
          <img
            src={item.image}
            alt={item.alt}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
            loading="lazy"
          />
          <span className="absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-gold transition duration-500 group-hover:scale-x-100" />
          <span className="absolute left-4 top-4 font-serif text-sm tracking-[0.2em] text-white mix-blend-difference">
            {label}
          </span>
        </div>
        <div className="flex flex-1 flex-col border border-t-0 border-forest/10 px-6 py-6">
          <h3 className="font-display text-[2rem] leading-none text-forest">{item.name}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">{item.short}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-forest">
            {copy.products.learn}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </article>
  )
}
