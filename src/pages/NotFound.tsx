import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | AIM Universal LLP" description="This page is not part of the AIM Universal LLP website." path="/404" />
      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-6 py-24 md:px-10">
          <p className="eyebrow text-gold-deep">404</p>
          <h1 className="display mt-4 text-6xl">This page is not in the field.</h1>
          <p className="mt-5 max-w-md text-lg text-muted">The address does not match a page on this site.</p>
          <Link to="/" className="mt-8 inline-flex text-[11px] uppercase tracking-[0.18em] text-forest">
            Back to home
          </Link>
        </div>
      </section>
    </>
  )
}
