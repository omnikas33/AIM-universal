import { Link, useParams } from "react-router-dom"
import { ProductCard } from "../components/ProductCard"
import { Seo } from "../components/Seo"
import { MagneticButton } from "../components/MagneticButton"
import { getProduct, relatedProducts } from "../data/products"
import type { SpecRow } from "../data/products"
import { labelOf, localizeProduct, useI18n, valueOf } from "../i18n"
import { pageUrl, SITE_NAME } from "../data/site"
import NotFound from "./NotFound"

const LOT = "Stated with the lot"

export default function ProductPage() {
  const { slug } = useParams()
  const { copy } = useI18n()
  const found = getProduct(slug)
  if (!found) return <NotFound />
  const product = localizeProduct(found, copy)
  const related = relatedProducts(product.slug)
  const show = (row: SpecRow) => ({ label: labelOf(copy, row.label), value: valueOf(copy, row.value), open: row.value === LOT })

  return (
    <>
      <Seo
        title={`${product.name} | ${SITE_NAME}`}
        description={product.overview}
        path={`/products/${product.slug}`}
        image={product.image}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.overview,
          image: pageUrl(product.image),
          category: "Agricultural product",
          brand: { "@type": "Brand", name: SITE_NAME },
        }}
      />

      <article className="bg-cream">
        <header className="relative isolate min-h-[78svh] bg-forest text-cream">
          <img
            src={product.image}
            alt={product.alt}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-forest/20" />
          <div className="relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-end px-6 pb-20 pt-32 md:px-10">
            <p className="eyebrow text-gold">{copy.product.kicker}</p>
            <h1 className="display mt-4 max-w-4xl text-[clamp(3.2rem,6.4vw,6.2rem)] text-cream">{product.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/85">{product.short}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton to={`/contact?product=${product.slug}#quote`} variant="gold">
                {copy.product.enquiry}
              </MagneticButton>
              <a
                href="#specifications"
                className="inline-flex items-center justify-center rounded-full border border-white/45 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-forest"
              >
                {copy.product.specs}
              </a>
            </div>
          </div>
        </header>

        <section className="relative z-10 mx-auto -mt-10 grid max-w-[1440px] gap-3 px-6 sm:grid-cols-2 lg:grid-cols-4 md:px-10">
          {product.points.map((point) => (
            <div key={point} className="border border-forest/10 bg-white px-5 py-5 shadow-[0_18px_40px_-28px_rgba(18,61,36,0.7)]">
              <span className="mb-3 block h-1 w-8 bg-gold" />
              <p className="text-sm leading-relaxed text-ink">{point}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto grid max-w-[1440px] items-start gap-10 px-6 py-16 md:px-10 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl text-forest">{copy.product.overview}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{product.overview}</p>
            <div className="mt-8 border-t border-forest/10 pt-6">
              <h2 className="font-display text-2xl text-forest">{copy.product.packaging}</h2>
              <p className="mt-3 leading-relaxed text-muted">{product.packaging}</p>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted">{copy.product.photoNote}</p>
          </div>

          <div id="specifications" className="scroll-mt-28 border border-forest/15 bg-white lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/10 px-6 py-5">
              <h2 className="font-display text-3xl text-forest">{copy.product.specs}</h2>
              <span className="border border-gold px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-forest">
                {product.confirmed ? copy.product.fromSheet : copy.product.pending}
              </span>
            </div>
            <SpecTable rows={product.specs.map(show)} />
            <p className="px-6 py-4 text-xs leading-relaxed text-muted">
              {product.confirmed ? copy.product.sheetNote : copy.product.pendingNote}
            </p>
          </div>
        </section>

        {product.secondaryImage ? (
          <figure className="mx-auto max-w-[1440px] px-6 md:px-10">
            <img
              src={product.secondaryImage}
              alt={product.secondaryAlt}
              className="aspect-[21/9] w-full object-cover"
              loading="lazy"
            />
          </figure>
        ) : null}

        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10">
          <div className="flex flex-col gap-6 bg-forest px-7 py-10 text-cream md:flex-row md:items-center md:justify-between md:px-12">
            <div className="max-w-xl">
              <p className="eyebrow text-gold">{copy.product.kicker}</p>
              <h2 className="display mt-3 text-4xl text-cream md:text-5xl">{product.name}</h2>
              <p className="mt-3 text-cream/80">{copy.contact.body}</p>
            </div>
            <MagneticButton to={`/contact?product=${product.slug}#quote`} variant="gold">
              {copy.product.enquiry}
            </MagneticButton>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 pb-20 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-4xl text-forest">{copy.product.related}</h2>
            <Link to="/products" className="text-[11px] uppercase tracking-[0.18em] text-forest">
              {copy.product.all}
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((item, index) => (
              <ProductCard key={item.slug} product={item} index={index} />
            ))}
          </div>
        </div>
      </article>
    </>
  )
}

function SpecTable({ rows }: { rows: Array<SpecRow & { open?: boolean }> }) {
  return (
    <dl>
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] gap-4 border-b border-forest/10 px-6 py-3.5 text-sm last:border-b-0"
        >
          <dt className="text-muted">{row.label}</dt>
          <dd className={row.open ? "text-natural" : "font-medium text-ink"}>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
