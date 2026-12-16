import { createContext, useContext, useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import type { Product } from "../data/products"
import { en, type Copy } from "./en"
import { ar } from "./ar"
import { es } from "./es"
import { hi } from "./hi"

export const languages = [
  { id: "en", label: "English", short: "EN" },
  { id: "hi", label: "हिन्दी", short: "हि" },
  { id: "ar", label: "العربية", short: "ع" },
  { id: "es", label: "Español", short: "ES" },
] as const

export type Lang = (typeof languages)[number]["id"]

const overlays: Record<Lang, Partial<Copy>> = {
  en: {},
  hi,
  ar,
  es,
}

function merge<T>(base: T, extra: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(extra) ? extra : base) as T
  if (base && typeof base === "object") {
    const over = extra && typeof extra === "object" ? (extra as Record<string, unknown>) : {}
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
    for (const key of Object.keys(over)) {
      out[key] = merge((base as Record<string, unknown>)[key], over[key])
    }
    return out as T
  }
  return (extra ?? base) as T
}

type I18nValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  copy: Copy
}

const I18nContext = createContext<I18nValue | null>(null)

function readLang(): Lang {
  const stored = localStorage.getItem("aim-lang")
  if (stored === "en" || stored === "hi" || stored === "ar" || stored === "es") return stored
  return "en"
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang)
  const copy = useMemo(() => merge(en, overlays[lang]), [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    localStorage.setItem("aim-lang", lang)
  }, [lang])

  return <I18nContext.Provider value={{ lang, setLang, copy }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const value = useContext(I18nContext)
  if (!value) throw new Error("useI18n must be used within I18nProvider")
  return value
}

export function localizeProduct(product: Product, copy: Copy): Product {
  const text = copy.productText[product.slug]
  if (!text) return product
  return {
    ...product,
    name: text.name ?? product.name,
    short: text.short ?? product.short,
    overview: text.overview ?? product.overview,
    points: text.points ?? product.points,
    packaging: text.packaging ?? product.packaging,
    alt: text.alt ?? product.alt,
    secondaryAlt: text.secondaryAlt ?? product.secondaryAlt,
    varieties: product.varieties?.map((variety) => {
      const extra = text.varieties?.[variety.id]
      return {
        ...variety,
        name: extra?.name ?? variety.name,
        summary: extra?.summary ?? variety.summary,
      }
    }),
  }
}

export function useLocalizedProduct(product: Product) {
  const { copy } = useI18n()
  return localizeProduct(product, copy)
}

export function labelOf(copy: Copy, label: string) {
  return copy.specs.labels[label] ?? label
}

export function valueOf(copy: Copy, value: string) {
  return copy.specs.values[value] ?? value
}
