import { useLenis } from "lenis/react"
import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { navLinks, sectionDots } from "../data/site"
import { useI18n } from "../i18n"
import { Logo } from "./Mark"
import { MagneticButton } from "./MagneticButton"
import { SiteControls } from "./SiteControls"

export function Navbar() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("home")

  const syncSection = () => {
    const marker = window.innerHeight * 0.35
    let current = "home"
    for (const item of sectionDots) {
      const node = document.getElementById(item.id)
      if (!node) continue
      if (node.getBoundingClientRect().top <= marker) current = item.id
    }
    setActive((prev) => (prev === current ? prev : current))
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!open) {
      lenis?.start()
      return
    }
    lenis?.stop()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      lenis?.start()
    }
  }, [open, lenis])

  useLenis(() => {
    if (pathname === "/") syncSection()
  }, [pathname])

  useEffect(() => {
    if (pathname !== "/") return
    syncSection()
    const id = window.setTimeout(syncSection, 120)
    window.addEventListener("resize", syncSection)
    return () => {
      window.clearTimeout(id)
      window.removeEventListener("resize", syncSection)
    }
  }, [pathname, hash])

  const { copy } = useI18n()
  const onHero = pathname === "/" && !scrolled && !open
  const tone = onHero ? "light" : "dark"
  const navActive = active === "about" ? "home" : active
  const labels: Record<string, string> = {
    home: copy.nav.home,
    products: copy.nav.products,
    vision: copy.nav.vision,
    "why-us": copy.nav.why,
    global: copy.nav.global,
    contact: copy.nav.contact,
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
          onHero ? "bg-transparent" : "border-b border-forest/10 bg-cream/92 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[4.75rem] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-8">
          <Link to="/#home" aria-label="AIM Universal LLP, home" className="shrink-0">
            <Logo tone={tone} />
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.href}
                data-active={pathname === "/" ? navActive === link.id : link.id === "contact" && pathname === "/contact"}
                className={`nav-link text-[12px] tracking-[0.08em] ${onHero ? "text-white/90" : "text-ink"}`}
              >
                {labels[link.id]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <SiteControls light={onHero} />
            <MagneticButton to="/contact" variant="gold" className="hidden lg:inline-flex">
              {copy.nav.quote}
            </MagneticButton>
            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center xl:hidden ${onHero ? "text-white" : "text-forest"}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? copy.nav.close : copy.nav.open}</span>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-50 bg-forest text-cream xl:hidden">
          <div className="flex h-[4.75rem] items-center justify-between px-5">
            <Logo tone="light" />
            <button type="button" className="inline-flex h-11 w-11 items-center justify-center" onClick={() => setOpen(false)}>
              <span className="sr-only">{copy.nav.close}</span>
              <X />
            </button>
          </div>
          <nav className="flex flex-col gap-2 px-6 pt-6" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                to={link.href}
                className="border-b border-white/10 py-4 font-display text-4xl"
                onClick={() => setOpen(false)}
              >
                {labels[link.id]}
              </Link>
            ))}
            <MagneticButton to="/contact" variant="gold" className="mt-8 w-fit" onClick={() => setOpen(false)}>
              {copy.nav.quote}
            </MagneticButton>
          </nav>
        </div>
      ) : null}

      {pathname === "/" ? (
        <nav className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 xl:flex" aria-label="On this page">
          {sectionDots.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              aria-label={item.label}
              className={`block h-2.5 w-2.5 rounded-full border border-gold transition ${
                active === item.id ? "scale-125 bg-gold" : "bg-forest/30"
              }`}
            />
          ))}
        </nav>
      ) : null}
    </>
  )
}
