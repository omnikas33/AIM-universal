import { Link, useParams } from "react-router-dom"
import { ProductCard } from "../components/ProductCard"
import { Seo } from "../components/Seo"
import { MagneticButton } from "../components/MagneticButton"
import { getProduct, relatedProducts } from "../data/products"
import type { SpecRow } from "../data/products"
import { labelOf, localizeProduct, useI18n, valueOf } from "../i18n"
import { pageUrl, SITE_NAME } from "../data/site"
import NotFound from "./NotFound"

export default function ProductPage() {
  const { slug } = useParams()
  const { copy } = useI18n()
  const found = getProduct(slug)
  if (!found) return <NotFound />
  const product = localizeProduct(found, copy)
  const related = relatedProducts(product.slug)

  const show = (row: SpecRow) => ({ label: labelOf(copy, row.label), value: valueOf(copy, row.value) })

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

      <article>
        <div className="relative h-[68vh] min-h-[420px] bg-cream-deep">
          <img src={product.image} alt={product.alt} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-forest/10" />
        </div>

        <div className="relative z-10 mx-auto -mt-24 max-w-[1440px] px-6 md:px-10">
          <div className="max-w-xl bg-cream px-7 py-8 md:px-10 md:py-10">
            <p className="eyebrow text-natural">{copy.product.kicker}</p>
            <h1 className="display mt-3 text-[clamp(3rem,5vw,5rem)]">{product.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{product.short}</p>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 md:px-10 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl">{copy.product.overview}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{product.overview}</p>
            <ul className="mt-8 space-y-3">
              {product.points.map((point) => (
                <li key={point} className="flex gap-3 text-ink">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-muted">
              {copy.product.photoNote}
            </p>
          </div>
          <div className="lg:col-span-6">
            {product.secondaryImage ? (
              <img
                src={product.secondaryImage}
                alt={product.secondaryAlt}
                className="mb-8 aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            ) : null}
            {product.varieties?.length ? (
              <div className="grid gap-6">
                {product.varieties.map((variety) => (
                  <div key={variety.id} className="border border-forest/15 bg-white">
                    <div className="border-b border-forest/10 px-6 py-4">
                      <h2 className="font-display text-2xl text-forest">{variety.name}</h2>
                      <p className="mt-2 text-sm text-muted">{variety.summary}</p>
                    </div>
                    <SpecTable rows={variety.specs.map(show)} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-forest/15 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/10 px-6 py-4">
                  <h2 className="eyebrow text-forest">{copy.product.specs}</h2>
                  <span className="border border-gold px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-forest">
                    {product.confirmed ? copy.product.fromSheet : copy.product.pending}
                  </span>
                </div>
                <SpecTable rows={product.specs.map(show)} />
                <p className="px-6 py-4 text-xs leading-relaxed text-muted">
                  {product.confirmed ? copy.product.sheetNote : copy.product.pendingNote}
                </p>
              </div>
            )}
            {product.comparison ? (
              <div className="mt-6 border border-forest/15 bg-white">
                <h2 className="border-b border-forest/10 px-6 py-4 font-display text-2xl text-forest">{copy.product.compare}</h2>
                <div className="grid grid-cols-3 gap-3 border-b border-forest/10 px-6 py-3 text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span>{copy.product.feature}</span>
                  <span>{copy.product.hulled}</span>
                  <span>{copy.product.natural}</span>
                </div>
                {product.comparison.map((row) => (
                  <div key={row.feature} className="grid grid-cols-3 gap-3 border-b border-forest/10 px-6 py-3 text-sm last:border-b-0">
                    <span className="text-muted">{labelOf(copy, row.feature)}</span>
                    <span>{valueOf(copy, row.hulled)}</span>
                    <span>{valueOf(copy, row.natural)}</span>
                  </div>
                ))}
              </div>
            ) : null}
            {product.varieties?.length ? (
              <p className="mt-4 text-xs leading-relaxed text-muted">{copy.product.sheetNote}</p>
            ) : null}
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 pb-8 md:px-10">
          <div className="grid gap-8 border border-forest/10 bg-cream-deep/60 p-7 md:grid-cols-[1.2fr_auto] md:items-center md:p-10">
            <div>
              <h2 className="font-display text-3xl">{copy.product.packaging}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{product.packaging}</p>
            </div>
            <MagneticButton to={`/contact?product=${product.slug}#quote`} variant="forest">
              {copy.product.enquiry}
            </MagneticButton>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-4xl">{copy.product.related}</h2>
            <Link to="/products" className="text-[11px] uppercase tracking-[0.18em] text-forest">
              {copy.product.all}
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item, index) => (
              <ProductCard key={item.slug} product={item} index={index} />
            ))}
          </div>
        </div>
      </article>
    </>
  )
}

function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <dl>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[1fr_1.1fr] gap-4 border-b border-forest/10 px-6 py-3.5 text-sm last:border-b-0">
          <dt className="text-muted">{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
