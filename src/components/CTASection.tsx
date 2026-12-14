import { MagneticButton } from "./MagneticButton"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-forest">
      <img
        src="/images/cta.webp"
        alt="A wide green field under a warm evening sky"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-forest/78" />
      <div className="grain absolute inset-0" />
      <div className="relative mx-auto grid max-w-[1440px] px-6 py-24 md:px-10 lg:py-32">
        <div className="max-w-2xl bg-cream px-7 py-10 text-ink md:px-12 md:py-14">
          <p className="eyebrow text-natural">Enquire</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">Let’s Build a Global Partnership.</h2>
          <span className="mt-6 block h-px w-16 bg-gold" />
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            Looking for a reliable Indian agricultural products supplier? Connect with AIM Universal LLP and explore
            business opportunities.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton to="/contact#quote" variant="gold">
              Request a Quote
            </MagneticButton>
            <MagneticButton to="/contact" variant="line">
              Contact Our Team
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
