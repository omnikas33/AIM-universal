import { Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_TEL, WEB_DEV_PHONE, WEB_DEV_TEL, whatsappLink } from "../data/site"
import { useI18n } from "../i18n"
import { Logo, WhatsAppIcon } from "./Mark"

const links = [
  { id: "home", to: "/#home" },
  { id: "about", to: "/#about" },
  { id: "products", to: "/products" },
  { id: "vision", to: "/#vision" },
  { id: "why", to: "/#why-us" },
  { id: "contact", to: "/contact" },
] as const

export function Footer() {
  const { copy } = useI18n()
  const labels: Record<(typeof links)[number]["id"], string> = {
    home: copy.nav.home,
    about: copy.footer.about,
    products: copy.nav.products,
    vision: copy.nav.vision,
    why: copy.nav.why,
    contact: copy.nav.contact,
  }
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-16 md:px-10 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm font-serif text-3xl italic leading-snug text-cream">
            {copy.footer.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
              {copy.footer.call}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-ink transition hover:bg-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {copy.footer.whatsapp}
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow text-gold">{copy.footer.navigate}</p>
          <ul className="mt-5 space-y-3">
            {links.map((link) => (
              <li key={link.id}>
                <Link to={link.to} className="text-sm text-cream/80 transition hover:text-gold">
                  {labels[link.id]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="eyebrow text-gold">{copy.footer.contact}</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="transition hover:text-gold">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href="https://theaimuniversal.com/" className="transition hover:text-gold">
                theaimuniversal.com
              </a>
            </li>
            <li>
              <a href={EMAIL_HREF} className="break-all transition hover:text-gold">
                {EMAIL}
              </a>
            </li>
          </ul>
          <div className="mt-8 flex gap-6 text-xs uppercase tracking-[0.16em] text-cream/60">
            <Link to="/privacy" className="hover:text-gold">
              {copy.footer.privacy}
            </Link>
            <Link to="/terms" className="hover:text-gold">
              {copy.footer.terms}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-6 text-xs leading-relaxed text-cream/45 md:px-10">
          <p>
            © {new Date().getFullYear()} AIM Universal LLP. {copy.footer.rights}
          </p>
          <p>
            {copy.footer.webDev}{" "}
            <a href={`tel:${WEB_DEV_TEL}`} className="text-cream/70 transition hover:text-gold">
              {WEB_DEV_PHONE}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
