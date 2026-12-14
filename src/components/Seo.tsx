import { useEffect } from "react"
import { pageUrl } from "../data/site"

type SeoProps = {
  title: string
  description: string
  path?: string
  image?: string
  jsonLd?: Record<string, unknown>
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

export function Seo({ title, description, path = "/", image = "/images/og.webp", jsonLd }: SeoProps) {
  const json = jsonLd ? JSON.stringify(jsonLd) : ""

  useEffect(() => {
    document.title = title
    const url = pageUrl(path)
    const imageUrl = image.startsWith("http") ? image : pageUrl(image)

    upsertMeta("name", "description", description)
    upsertMeta("property", "og:title", title)
    upsertMeta("property", "og:description", description)
    upsertMeta("property", "og:url", url)
    upsertMeta("property", "og:image", imageUrl)
    upsertMeta("property", "og:type", "website")
    upsertMeta("name", "twitter:card", "summary_large_image")
    upsertMeta("name", "twitter:title", title)
    upsertMeta("name", "twitter:description", description)
    upsertMeta("name", "twitter:image", imageUrl)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement("link")
      canonical.setAttribute("rel", "canonical")
      document.head.appendChild(canonical)
    }
    canonical.setAttribute("href", url)

    const existing = document.getElementById("page-jsonld")
    existing?.remove()
    if (json) {
      const script = document.createElement("script")
      script.id = "page-jsonld"
      script.type = "application/ld+json"
      script.text = json
      document.head.appendChild(script)
    }

    return () => {
      document.getElementById("page-jsonld")?.remove()
    }
  }, [title, description, path, image, json])

  return null
}
