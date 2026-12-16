import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { useI18n } from "../i18n"

export default function NotFound() {
  const { copy } = useI18n()
  return (
    <>
      <Seo title="Page not found | AIM Universal LLP" description={copy.notFound.body} path="/404" />
      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-6 py-24 md:px-10">
          <p className="eyebrow text-gold-deep">404</p>
          <h1 className="display mt-4 text-6xl">{copy.notFound.title}</h1>
          <p className="mt-5 max-w-md text-lg text-muted">{copy.notFound.body}</p>
          <Link to="/" className="mt-8 inline-flex text-[11px] uppercase tracking-[0.18em] text-forest">
            {copy.notFound.home}
          </Link>
        </div>
      </section>
    </>
  )
}
