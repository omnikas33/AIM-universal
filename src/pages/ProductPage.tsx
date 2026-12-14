import { Link, useParams } from "react-router-dom"
import { ProductCard } from "../components/ProductCard"
import { Seo } from "../components/Seo"
import { MagneticButton } from "../components/MagneticButton"
import { getProduct, relatedProducts } from "../data/products"
import { pageUrl, SITE_NAME } from "../data/site"
import NotFound from "./NotFound"

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />

  const related = relatedProducts(product.slug)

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
            <p className="eyebrow text-natural">The collection</p>
            <h1 className="display mt-3 text-[clamp(3rem,5vw,5rem)]">{product.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{product.short}</p>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 md:px-10 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl">Overview</h2>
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
              Photographs on this page illustrate the commodity. Appearance, grade and form are confirmed against the
              specification for each enquiry.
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
            <div className="border border-forest/15 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/10 px-6 py-4">
                <h2 className="eyebrow text-forest">Available specifications</h2>
                <span className="border border-gold px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-forest">
                  To be confirmed
                </span>
              </div>
              <dl>
                {product.specs.map((row) => (
                  <div key={row.label} className="grid grid-cols-[1fr_1.1fr] gap-4 border-b border-forest/10 px-6 py-3.5 text-sm last:border-b-0">
                    <dt className="text-muted">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="px-6 py-4 text-xs leading-relaxed text-muted">
                Moisture, purity, curcumin, mesh and shelf life are left blank on purpose. They will be published when
                AIM Universal LLP provides them. This sheet is not a contract.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 pb-8 md:px-10">
          <div className="grid gap-8 border border-forest/10 bg-cream-deep/60 p-7 md:grid-cols-[1.2fr_auto] md:items-center md:p-10">
            <div>
              <h2 className="font-display text-3xl">Packaging</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{product.packaging}</p>
            </div>
            <MagneticButton to={`/contact?product=${product.slug}#quote`} variant="forest">
              Export enquiry
            </MagneticButton>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-4xl">Related products</h2>
            <Link to="/products" className="text-[11px] uppercase tracking-[0.18em] text-forest">
              All products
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
