import { Moon, Sun } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { languages, useI18n } from "../i18n"
import { useTheme } from "../theme"

export function SiteControls({ light }: { light: boolean }) {
  const { lang, setLang, copy } = useI18n()
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const current = languages.find((item) => item.id === lang) ?? languages[0]
  const ink = light ? "text-white" : "text-ink"
  const line = light ? "border-white/30" : "border-forest/20"

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("pointerdown", onPointer)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("pointerdown", onPointer)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={root} className="flex items-center gap-1.5">
      <div className="relative">
        <button
          type="button"
          className={`inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-2.5 text-[11px] tracking-[0.14em] ${line} ${ink}`}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-label={copy.nav.language}
          onClick={() => setOpen((value) => !value)}
        >
          {current.short}
        </button>
        {open ? (
          <ul
            role="listbox"
            aria-label={copy.nav.language}
            className="absolute end-0 top-12 z-50 min-w-36 border border-forest/10 bg-cream py-1 text-ink shadow-lg"
          >
            {languages.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={item.id === lang}
                  className={`block w-full px-4 py-2 text-start text-sm ${item.id === lang ? "text-forest" : "text-ink"}`}
                  onClick={() => {
                    setLang(item.id)
                    setOpen(false)
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <button
        type="button"
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${line} ${ink}`}
        aria-label={theme === "dark" ? copy.nav.day : copy.nav.night}
        aria-pressed={theme === "dark"}
        onClick={toggle}
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </div>
  )
}
