import { useSearchParams } from "react-router-dom"
import { ContactForm } from "../components/ContactForm"
import { Seo } from "../components/Seo"
import { WhatsAppIcon } from "../components/Mark"
import { products } from "../data/products"
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../data/site"
import { localizeProduct, useI18n } from "../i18n"

export default function ContactPage() {
  const [params] = useSearchParams()
  const { copy } = useI18n()
  const presetProduct = products.find((product) => product.slug === params.get("product"))
  const preset = presetProduct ? localizeProduct(presetProduct, copy).name : ""

  return (
    <>
      <Seo
        title={copy.contact.seoTitle}
        description={copy.contact.seoDescription}
        path="/contact"
      />
      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-natural">{copy.contact.kicker}</p>
            <h1 className="display mt-4 text-[clamp(3rem,5.5vw,5.2rem)]">{copy.contact.title}</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{copy.contact.body}</p>
            <dl className="mt-10 space-y-6">
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">{copy.contact.phone}</dt>
                <dd className="mt-2 font-display text-3xl">
                  <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">{copy.contact.whatsapp}</dt>
                <dd className="mt-2">
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-forest"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    {copy.contact.message} {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">{copy.contact.website}</dt>
                <dd className="mt-2">
                  <a href="https://theaimuniversal.com/">theaimuniversal.com</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">{copy.contact.email}</dt>
                <dd className="mt-2">
                  <a href={EMAIL_HREF} className="break-all text-forest">
                    {EMAIL}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7">
            <ContactForm initialProduct={preset} />
          </div>
        </div>
      </section>
    </>
  )
}
