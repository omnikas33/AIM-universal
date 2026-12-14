import { useSearchParams } from "react-router-dom"
import { ContactForm } from "../components/ContactForm"
import { Seo } from "../components/Seo"
import { WhatsAppIcon } from "../components/Mark"
import { products } from "../data/products"
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../data/site"

export default function ContactPage() {
  const [params] = useSearchParams()
  const preset = products.find((product) => product.slug === params.get("product"))?.name ?? ""

  return (
    <>
      <Seo
        title="Contact AIM Universal LLP"
        description="Speak with AIM Universal LLP about turmeric fingers, groundnuts, onion powder and sesame seeds. Call or WhatsApp +91 9146932999."
        path="/contact"
      />
      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-natural">Contact</p>
            <h1 className="display mt-4 text-[clamp(3rem,5.5vw,5.2rem)]">Write to the house.</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              AIM Universal LLP supplies Indian agricultural products for buyers who want a clear conversation about
              quality, quantity and timing.
            </p>
            <dl className="mt-10 space-y-6">
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">Phone</dt>
                <dd className="mt-2 font-display text-3xl">
                  <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">WhatsApp</dt>
                <dd className="mt-2">
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-forest"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Message {PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">Website</dt>
                <dd className="mt-2">
                  <a href="https://theaimuniversal.com/">theaimuniversal.com</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-gold-deep">Email</dt>
                <dd className="mt-2 text-muted">Official email to be confirmed</dd>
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
