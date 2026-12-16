import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { products } from "../data/products"
import { localizeProduct, useI18n } from "../i18n"
import { pageUrl } from "../data/site"

export default function ProductsPage() {
  const { copy } = useI18n()
  const catalogue = products.map((product) => localizeProduct(product, copy))
  return (
    <>
      <Seo
        title={`${copy.products.pageTitle} | AIM Universal LLP`}
        description={copy.products.pageBody}
        path="/products"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Our Products",
          url: pageUrl("/products"),
          isPartOf: { "@type": "WebSite", name: "AIM Universal LLP", url: pageUrl("/") },
        }}
      />
      <section className="bg-cream">
        <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-16 md:px-10 md:pt-24">
          <p className="eyebrow text-natural">{copy.product.kicker}</p>
          <h1 className="display mt-4 max-w-3xl text-[clamp(3rem,6vw,5.4rem)]">{copy.products.pageTitle}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{copy.products.pageBody}</p>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10">
          {catalogue.map((product, index) => (
            <article
              key={product.slug}
              className="grid items-center gap-8 border-t border-forest/10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16"
            >
              <div className={`overflow-hidden lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`} data-clip>
                <img
                  src={product.image}
                  alt={product.alt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-5">
                <p className="font-serif text-2xl text-gold-deep">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="display mt-3 text-5xl">{product.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-muted">{product.short}</p>
                <ul className="mt-6 space-y-2 text-sm text-ink">
                  {product.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/products/${product.slug}`}
                  className="mt-8 inline-flex text-[11px] uppercase tracking-[0.18em] text-forest"
                >
                  {copy.products.learn}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
