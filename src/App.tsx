import { useReducedMotion } from "framer-motion"
import { ReactLenis } from "lenis/react"
import { lazy, useEffect } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { CustomCursor } from "./components/CustomCursor"
import { LenisDriver } from "./components/LenisDriver"
import { Preloader } from "./components/Preloader"
import { ScrollEffects } from "./components/ScrollEffects"
import { ScrollProgress } from "./components/ScrollProgress"
import { I18nProvider } from "./i18n"
import { RootLayout } from "./layouts/RootLayout"
import Home from "./pages/Home"
import { ThemeProvider } from "./theme"

const ProductsPage = lazy(() => import("./pages/ProductsPage"))
const ProductPage = lazy(() => import("./pages/ProductPage"))
const ContactPage = lazy(() => import("./pages/ContactPage"))
const LegalPage = lazy(() => import("./pages/LegalPage"))
const NotFound = lazy(() => import("./pages/NotFound"))

export default function App() {
  const reduce = useReducedMotion()

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"
  }, [])

  return (
    <BrowserRouter>
      <I18nProvider>
      <ThemeProvider>
      <ReactLenis
        root
        options={{
          autoRaf: reduce === true,
          lerp: reduce ? 1 : 0.085,
          anchors: { offset: -88 },
          allowNestedScroll: true,
        }}
      >
        <LenisDriver enabled={reduce !== true} />
        <ScrollEffects />
        <ScrollProgress />
        <CustomCursor />
        <Preloader />
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/sesame-seeds" element={<Navigate to="/products/sesame-natural" replace />} />
            <Route path="products/:slug" element={<ProductPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy" element={<LegalPage kind="privacy" />} />
            <Route path="terms" element={<LegalPage kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ReactLenis>
      </ThemeProvider>
      </I18nProvider>
    </BrowserRouter>
  )
}
