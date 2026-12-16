import { useLenis } from "lenis/react"
import { Suspense, useEffect, useRef } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { Footer } from "../components/Footer"
import { Mark, WhatsAppIcon } from "../components/Mark"
import { Navbar } from "../components/Navbar"
import { PHONE_TEL, whatsappLink } from "../data/site"
import { useI18n } from "../i18n"

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  lenisRef.current = lenis

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const current = lenisRef.current
      if (hash) {
        const target = document.querySelector(hash)
        if (target instanceof HTMLElement) {
          if (current) current.scrollTo(target, { offset: -88 })
          else target.scrollIntoView()
        }
        return
      }
      if (current) current.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }, 60)
    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-cream text-forest">
      <Mark className="h-12 w-12" />
    </div>
  )
}

export function RootLayout() {
  const { pathname } = useLocation()
  const { copy } = useI18n()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToHash />
      <Navbar />
      <main id="main" className={pathname === "/" ? "" : "pt-[4.75rem]"}>
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 bg-forest/95 text-cream backdrop-blur md:hidden">
        <a href={`tel:${PHONE_TEL}`} className="py-3.5 text-center text-[11px] uppercase tracking-[0.18em]">
          {copy.footer.call}
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 py-3.5 text-[11px] uppercase tracking-[0.18em] text-gold"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {copy.footer.whatsapp}
        </a>
      </div>
      <div className="h-14 md:hidden" />
    </>
  )
}
