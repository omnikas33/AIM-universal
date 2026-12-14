import { Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../data/site"
import { Logo, WhatsAppIcon } from "./Mark"

const links = [
  { label: "Home", to: "/#home" },
  { label: "About Us", to: "/#about" },
  { label: "Our Products", to: "/products" },
  { label: "Vision & Mission", to: "/#vision" },
  { label: "Why Choose Us", to: "/#why-us" },
  { label: "Contact Us", to: "/contact" },
]

export function Footer() {
  return (
    <footer className="bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-16 md:px-10 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm font-serif text-3xl italic leading-snug text-cream">
            Pure by Nature. Trusted by the World.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] transition hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-ink transition hover:bg-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow text-gold">Navigate</p>
          <ul className="mt-5 space-y-3">
            {links.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-sm text-cream/80 transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="eyebrow text-gold">Contact</p>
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
            <li>Email — to be confirmed</li>
          </ul>
          <div className="mt-8 flex gap-6 text-xs uppercase tracking-[0.16em] text-cream/60">
            <Link to="/privacy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-6 text-xs leading-relaxed text-cream/45 md:px-10">
          <p>© {new Date().getFullYear()} AIM Universal LLP. All rights reserved.</p>
          <p>
            Field photographs via Pexels and Unsplash. Turmeric and sesame photographs: Wikimedia Commons (CC0). Groundnut
            photograph:{" "}
            <a
              className="underline decoration-white/30 underline-offset-2 hover:text-gold"
              href="https://commons.wikimedia.org/wiki/File:Roasted_Peanuts_with_shell.jpg"
            >
              Wikimedia Commons, CC BY-SA 4.0
            </a>
            . Photographs illustrate the commodities and landscapes; they are not records of a specific AIM shipment.
          </p>
        </div>
      </div>
    </footer>
  )
}
